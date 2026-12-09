VERI.sorular = VERI.sorular || {};
VERI.sorular['kl11c-1'] = {
  no: 1, kok: 'Evaluate the statements about general anaesthesia in renal failure.', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 1284–1286]]',
  onermeler: [
    { t: 'Blood pressure can be measured with a cuff on an arm with a fistula.', d: false, n: 'The compression produced by the cuff carries a risk of thrombosis in the fistula. [[K7 s. 1284]]' },
    { t: 'If there is no hyperkalaemia, suxamethonium can be considered for intubation.', d: true, n: 'In this setting the book gives the suxamethonium dose as 1.5 mg/kg. [[K7 s. 1285]]' },
    { t: 'In anaemia, increased cardiac output supports oxygen delivery to the tissues.', d: true, n: 'Increased output is the main compensatory mechanism that maintains oxygen delivery in anaemia. [[K7 s. 1285]]' },
    { t: 'Morphine has a shorter duration of action in renal failure.', d: false, n: 'Morphine can be used, but its effect may be prolonged. [[K7 s. 1285]]' },
    { t: 'Lactated Ringer’s solution contains 4 mEq/L of potassium.', d: true, n: 'This potassium load matters particularly when a patient with hyperkalaemia needs large-volume fluid replacement. [[K7 s. 1286]]' }
  ]
};
VERI.sorular['kl11c-2'] = {
  no: 2, kok: 'Evaluate the statements about risk and monitoring in reduced renal reserve.', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 1286–1288]]',
  onermeler: [
    { t: 'Patients with a creatinine clearance of 40–60 mL/min are generally asymptomatic.', d: true, n: 'Even if there are no clinical symptoms in mild impairment, renal reserve is reduced. [[K7 s. 1286]]' },
    { t: 'Continued urine output proves that renal function is preserved.', d: false, n: 'Urine output should be monitored, but on its own it does not show that function is preserved. [[K7 s. 1287]]' },
    { t: 'The renoprotective effect of low-dose dopamine in the perioperative period has been proven.', d: false, n: 'It is stated that there is no evidence supporting the efficacy of dopamine infusion for this purpose. [[K7 s. 1287]]' },
    { t: 'Induction of anaesthesia in a hypovolaemic patient can cause hypotension.', d: true, n: 'If the circulating volume is inadequate, pressure often falls with induction and renal perfusion may be impaired further. [[K7 s. 1288]]' },
    { t: 'Monitoring urine output is unnecessary in significant blood loss.', d: false, n: 'If blood or fluid loss is marked, haemodynamics and urine output are monitored closely. [[K7 s. 1287]]' }
  ]
};
VERI.sorular['kl11c-3'] = {
  no: 3, kok: 'Evaluate the statements about patients with renovascular hypertension.', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 1289–1292]]',
  onermeler: [
    { t: 'The typical cause of proximal renal artery stenosis is an atheromatous plaque.', d: true, n: 'In about two thirds of cases the proximal stenosis is atheromatous. [[K7 s. 1290]]' },
    { t: 'Blood can be sampled from both renal veins for renin measurement to investigate the functional effect of the stenosis.', d: true, n: 'Selective venous sampling allows plasma renin activity to be measured in blood draining each kidney. [[K7 s. 1290]]' },
    { t: 'In bilateral renal artery stenosis, an ACE inhibitor can precipitate renal failure.', d: true, n: 'Because of this risk, the book regards ACE inhibitors as contraindicated in bilateral stenosis. [[K7 s. 1291]]' },
    { t: 'Arterial pressure is usually stable immediately after revascularisation.', d: false, n: 'Although improvement can be expected later, pressure often fluctuates in the early period. [[K7 s. 1292]]' },
    { t: 'Most of the reported operative deaths are related to myocardial infarction.', d: true, n: 'The book attributes this association to the high prevalence of coexisting coronary disease in older patients. [[K7 s. 1292]]' }
  ]
};

const KL11C_OKUMA = {
  entubasyon: [
    'If hyperkalaemia has not been detected, 1.5 mg/kg of suxamethonium can be used to facilitate endotracheal intubation. [[K7 s. 1285]]',
    'In hyperkalaemia, rocuronium 1 mg/kg, vecuronium 0.1 mg/kg or cisatracurium 0.15 mg/kg can be considered. [[K7 s. 1285]]',
    'Another option in hyperkalaemia is induction and intubation with propofol and lidocaine, without giving a muscle relaxant. [[K7 s. 1285]]'
  ],
  fistul: [
    'Do not measure blood pressure with a cuff on the arm with an arteriovenous fistula; the compression can cause thrombosis in the fistula. [[K7 s. 1284]]',
    'Patients with hypertension that is difficult to control may need continuous blood pressure monitoring by invasive or non-invasive means. [[K7 s. 1284]]'
  ],
  ventilasyon: [
    'When spontaneous ventilation is inadequate, CO₂ progressively accumulates and respiratory acidosis can worsen the existing acidaemia. [[K7 s. 1285]] The circulation can be severely depressed, and serum potassium can rise to dangerous levels. [[K7 s. 1285]]',
    'Respiratory alkalosis shifts the haemoglobin–oxygen dissociation curve to the left. [[K7 s. 1285]] Pre-existing hypocalcaemia can worsen and cerebral blood flow can fall. [[K7 s. 1285]]'
,
    'Controlled ventilation is considered in a patient with renal failure under general anaesthesia; the aim is to avoid both CO₂ accumulation and respiratory alkalosis. [[K7 s. 1285]]'
  ],
  sivi: [
    'In a superficial procedure with limited physiological effect, replacing insensible fluid losses alone is sufficient. [[K7 s. 1285]]',
    'When a substantial volume is needed for maintenance or resuscitation, isotonic crystalloid, colloid or both can be used. [[K7 s. 1285]] Because hyperchloraemia can adversely affect renal function, data support the preference for balanced crystalloids such as Plasma-Lyte or lactated Ringer’s over chloride-rich 0.9% saline. [[K7 s. 1285–1286]]',
    'If alkalosis is accompanied by hypochloraemia, the preference changes and 0.9% saline is favoured over a balanced crystalloid. [[K7 s. 1286]]',
    'If a large volume must be given to a hyperkalaemic patient, lactated Ringer’s solution, which contains 4 mEq/L of potassium, is avoided. [[K7 s. 1286]]'
  ],
  rezerv: [
    'The kidney has substantial functional reserve. The glomerular filtration rate, assessed by creatinine clearance, can fall from 120 to 60 mL/min without causing symptoms or signs. [[K7 s. 1286]]',
    'When clearance is in the range of 40–60 mL/min, patients often report no symptoms. [[K7 s. 1286]] In this mild impairment, normal circulating volume and normal renal perfusion must be maintained to preserve the remaining function. [[K7 s. 1286]]',
    'A fall in creatinine clearance to 25–40 mL/min indicates moderate impairment, that is, renal insufficiency. [[K7 s. 1286]] Azotaemia is always present, and hypertension and anaemia are common. [[K7 s. 1286]]'
  ],
  perfuzyon: [
    'Renal perfusion may already be reduced before induction. In hypovolaemic patients, arterial pressure often falls on induction of anaesthesia. [[K7 s. 1288]]',
    'If no vasopressor is given, hypotension usually persists until intubation or the surgical stimulus. [[K7 s. 1288]] After the initial fall in pressure, sympathetic stimulation or drugs can cause renal vasoconstriction and reduce perfusion further. [[K7 s. 1288]]',
    'If the reduction in perfusion persists, it can contribute to the development of renal dysfunction or failure after surgery. [[K7 s. 1288]] The time to intervene to prevent this course is before induction: adequate preoperative hydration prevents this sequence of events from starting in most patients. [[K7 s. 1288]]',
    'If the intravascular volume is adequate before induction, the sequence of hypotension, subsequent renal vasoconstriction and persistent hypoperfusion does not start in most patients. [[K7 s. 1288]]'
  ],
  darlik: [
    'Follow the course of the left renal artery from its origin at the aorta to the kidney. [[K7 s. 1289–1291]]',
    'The yellow plaque next to the aorta narrows the lumen at this end; proximal atheroma is the form of stenosis seen especially in men older than 55 years. [[K7 s. 1290]]',
    'Find the distal segment, whose outer surface looks smooth in the picture; stenosis due to fibromuscular dysplasia typically lies on this side, farther from the aortic origin. [[K7 s. 1290]]',
    'The fall in perfusion pressure reaching the kidney beyond the stenosis stimulates renin release. [[K7 s. 1289]]'
  ],
  girisim: [
    'Isolated renal artery stenosis can be corrected with a percutaneous stent. [[K7 s. 1291]] The procedure can be performed under local anaesthesia with either conscious or deep sedation. [[K7 s. 1291]]',
    'In aortorenal bypass, a saphenous vein, synthetic graft or segment of hypogastric artery is used. [[K7 s. 1291]] Depending on the technique, aortic cross-clamping makes management more difficult; topical cooling can be applied to the affected kidney during the anastomosis. [[K7 s. 1292]]',
    'A bypass to the left renal artery can be made from the splenic artery. [[K7 s. 1291]] Because of the possibility of major blood loss in every open procedure, large-bore venous access and continuous intra-arterial pressure monitoring are used; heparinisation increases bleeding. [[K7 s. 1292]]',
    'In most patients hypertension resolves or improves markedly over time. [[K7 s. 1292]] However, because pressure can be quite variable in the early postoperative period, close haemodynamic monitoring continues after surgery. [[K7 s. 1292]]'
  ],
  girisim_res: [
    'The definitive diagnosis is made by renal arteriography, and percutaneous balloon angioplasty with a stent can be performed in the same session. [[K7 s. 1290]]',
    'In isolated renal artery stenosis, a percutaneous stent can be placed under local anaesthesia with conscious or deep sedation. [[K7 s. 1291]]'
  ]
};
const KL11C_NOT = {
  entubasyon: 'The flowchart is based on the K7 text; there is no book figure in this chapter. [[K7 s. 1284–1285]]',
  fistul: 'The two-arm view is schematic; the wrist AV fistula is shown on the right and the cuff and IV cannula on the left (the position of the cannula is not described in the book). [[K7 s. 1284]]',
  ventilasyon: 'The capnogram and panel curves are schematic; the book gives no numbers for these effects. [[K7 s. 1285]]',
  sivi: 'The chloride dots are schematic; the only numerical value given in the book is the potassium concentration in lactated Ringer’s solution (4 mEq/L). [[K7 s. 1286]]',
  rezerv: 'The clearance limits are from the book; the nephron symbols are scaled relative to a normal clearance of 120 mL/min. [[K7 s. 1286]]',
  perfuzyon: 'The curves are schematic; the book describes the sequence and gives no numerical values. [[K7 s. 1288]]',
  girisim_res: 'The anterior view is schematic; a cutaway at the origin of the left renal artery shows the stent and plaque. [[K7 s. 1290–1291]]',
  girisim: 'Anterior view, schematic; the patient’s left is on the right of the image. [[K7 s. 1291–1292]]'
};
const kl11cSekil = (ad, baslik) => `<div class="viz kl11c-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl11c_${ad}">${KL11C_OKUMA[ad].map(m => '<p>' + m + '</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${KL11C_NOT[ad] ? '<p class="viz-foot">' + KL11C_NOT[ad] + '</p>' : ''}</div>`;
const KL11C_NAV = [['induksiyon','Induction'],['idame','Ventilation and maintenance'],['sivi','Fluid choice'],['rezerv','Renal reserve'],['perfuzyon','Perfusion'],['vaka','Renal artery stenosis'],['girisim','Revascularisation'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
SAYFALAR['dersler/klinik/11c'] = {
  grup: 'dersler', eyebrow: 'Clinical · Chapter 11 · Lesson 11c',
  baslik: 'Intraoperative management in renal failure and in mild to moderate renal impairment',
  lede: 'How do potassium and circulating volume change the choice of drug at induction? In a patient with reduced renal reserve, which findings help to assess perfusion?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${KL11C_NAV.map(([id, ad]) => '<button type="button" data-scroll="kl11c-' + id + '">' + ad + '</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl11c-induksiyon"><h2>Induction in renal failure</h2>
<p class="intro">If there is nausea, vomiting or gastrointestinal bleeding, rapid-sequence induction and intubation should be performed, and hyperkalaemia must be taken into account when choosing the drug for intubation. [[K7 s. 1284–1285]]</p>
${kl11cSekil('entubasyon','Choose an intubation plan based on the serum potassium level')}
<h3>Before induction</h3>
<ul><li><b>Monitoring.</b> The risk of perioperative complications is increased in renal disease and failure; the extent of monitoring is determined by the patient’s general condition and the planned operation. [[K7 s. 1284]]</li>
<li><b>Cuff site.</b> Do not measure pressure with a cuff on the arm with an arteriovenous fistula; the compression can cause thrombosis in the fistula. [[K7 s. 1284]] Patients with hypertension that is difficult to control may need continuous blood pressure monitoring by invasive or non-invasive means. [[K7 s. 1284]] <a href="#/dersler/fizik/06b">Methods of measuring blood pressure</a></li>
<li><b>Volume and general condition.</b> Reduce the dose of the induction agent in a debilitated or critically ill patient, and in a patient who has recently had haemodialysis and remains relatively hypovolaemic. [[K7 s. 1284–1285]]</li></ul>
${kl11cSekil('fistul','Cuff and venous access placement in a patient with a fistula')}
<div class="card"><h3>Induction agent and airway response</h3><p>Commonly used options are propofol 1–2 mg/kg and etomidate 0.2–0.4 mg/kg. [[K7 s. 1285]] An opioid, esmolol or lidocaine can be used to attenuate the hypertensive response to airway instrumentation and intubation. [[K7 s. 1285]]</p></div>
</section>
<section class="wrap blk ders-sec" id="kl11c-idame"><h2>Cardiac output and ventilation during maintenance</h2>
<p class="intro">In anaemia, increased cardiac output is the main mechanism that helps maintain tissue oxygen delivery. Preserve cardiac output as far as possible when controlling hypertension. [[K7 s. 1285]]</p>
${kl11cSekil('ventilasyon','Which organs are affected if ventilation changes?')}
<p>Controlled ventilation should be considered in a patient with renal failure receiving general anaesthesia. [[K7 s. 1285]] In the ventilation plan, take into account the consequences of both carbon dioxide accumulation and respiratory alkalosis. [[K7 s. 1285]]</p>
<div class="cols"><div class="card"><h3>Maintenance options</h3><p>Volatile anaesthetics and propofol are suitable for maintenance; opioid options include fentanyl, sufentanil, alfentanil and remifentanil. [[K7 s. 1285]]</p></div><div class="card"><h3>Morphine and pethidine</h3><p>Morphine can be used, but its effect may be prolonged. [[K7 s. 1285]] Avoid pethidine (meperidine), because its metabolite norpethidine accumulates. [[K7 s. 1285]]</p></div></div></section>
<section class="wrap blk ders-sec" id="kl11c-sivi"><h2>How much fluid, and which solution?</h2>
<p class="intro">Fluid choice is determined first by the loss caused by the procedure, then by the patient’s chloride, potassium and acid–base status. [[K7 s. 1285–1286]]</p>
${kl11cSekil('sivi','Choose the fluid by changing the clinical situation')}
<ul><li><b>Uraemia.</b> Because of the glucose intolerance that accompanies uraemia, glucose-free solutions should be used. [[K7 s. 1286]]</li>
<li><b>Blood loss.</b> Replacement is given with colloid or red cell concentrate according to clinical need. [[K7 s. 1286]] The immunosuppression that accompanies allogeneic blood transfusion may reduce the likelihood of graft rejection if a kidney transplant is performed in future. [[K7 s. 1286]]</li>
<li><b>Hydroxyethyl starch.</b> Its use in critically ill patients, in patients with pre-existing renal dysfunction or for volume resuscitation is associated with an increased risk of acute kidney injury (AKI) and death. [[K7 s. 1286]] The book states that its use in other settings is controversial and under investigation. [[K7 s. 1286]]</li>
<li><b>Monitoring replacement.</b> After deciding which solution to use, assess how much fluid to give according to the state of the circulation. [[K7 s. 1285–1286]] Non-invasive measurements of stroke volume and cardiac output can guide intraoperative fluid therapy. [[K7 s. 1286]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl11c-rezerv"><h2>Renal reserve in mild and moderate impairment</h2>
<p class="intro">Even in an asymptomatic patient, a fall in creatinine clearance can indicate that the renal reserve that must be protected during surgery is reduced. [[K7 s. 1286]]</p>
${kl11cSekil('rezerv','Match the clearance range with the clinical finding')}
<p>Renal failure is relatively common after cardiac surgery and aortic reconstruction in particular; in a patient with moderate impairment, anaesthetic management is as important as in advanced failure. [[K7 s. 1286–1287]] <a href="#/dersler/fizyoloji/68">Renal filtration and reabsorption</a></p>
<h3>What increases the risk of acute deterioration?</h3>
<ul><li><b>Volume and perfusion.</b> Loss of intravascular volume and reduced renal perfusion are particularly important causes of postoperative acute renal failure. [[K7 s. 1287]]</li>
<li><b>Coexisting disease.</b> Sepsis, obstructive jaundice and crush injury are important risk factors. [[K7 s. 1287]] The combination of diabetes with pre-existing renal disease markedly increases the risk of perioperative loss of function and failure. [[K7 s. 1287]]</li>
<li><b>Drugs and contrast.</b> Radiocontrast agents, some antibiotics, angiotensin-converting enzyme (ACE) inhibitors and non-steroidal anti-inflammatory drugs can contribute to acute deterioration. [[K7 s. 1287]]</li></ul>
<h3>Protective approach</h3>
<p>Because mortality can exceed 50% when postoperative renal failure develops, the priority is to prevent loss of function. [[K7 s. 1287]] In cardiac operations, major aortic reconstructions and other procedures with a heavy physiological burden, adequate hydration and maintenance of renal blood flow are particularly important. [[K7 s. 1287]]</p>
<p>The use of mannitol, low-dose dopamine or fenoldopam infusion, loop diuretics and bicarbonate infusion for this purpose is controversial and their efficacy is unproven. [[K7 s. 1287]] K7 reports that N-acetylcysteine given before radiocontrast reduces the risk of contrast-induced AKI. [[K7 s. 1287]]</p>
<div class="note plain"><b>Atlas note.</b> The book says that N-acetylcysteine reduces the risk of contrast-induced AKI; in fact, large randomised trials (e.g. PRESERVE) have shown no benefit, and the current recommendation is adequate hydration for protection.</div></section>
<section class="wrap blk ders-sec" id="kl11c-perfuzyon"><h2>Renal perfusion from induction to maintenance</h2>
<p class="intro">In mild and moderate renal impairment, more important than the choice of induction agent is ensuring that the intravascular volume is adequate before induction. [[K7 s. 1288]]</p>
${kl11cSekil('perfuzyon','Follow the path from hypovolaemia to kidney damage')}
<h3>Monitoring according to the operation</h3>
<ul><li><b>If fluid loss is small,</b> the American Society of Anesthesiologists (ASA) standards for basic monitoring apply. [[K7 s. 1287]]</li>
<li><b>If blood or fluid loss is marked,</b> haemodynamics and urine output are monitored closely; a urine output above 0.5 mL/kg/h is preferred. [[K7 s. 1287]] Continued diuresis does not guarantee that renal function is preserved. [[K7 s. 1287]]</li>
<li><b>If pressure may change rapidly,</b> continuous invasive arterial pressure monitoring is important. [[K7 s. 1287–1288]] Examples include patients with poorly controlled hypertension and procedures in which abrupt changes in sympathetic stimulation, cardiac preload or afterload are expected. [[K7 s. 1287–1288]]</li></ul>
<h3>Why does perfusion fall during maintenance?</h3>
<div class="cols"><div class="card"><h4>Surgical causes</h4><p>Bleeding, vascular occlusion, abdominal compartment syndrome and arterial emboli can impair renal function. [[K7 s. 1288]]</p></div>
<div class="card"><h4>Anaesthesia and ventilation</h4><p>Myocardial depression or vasodilatation can cause hypotension, and positive-pressure ventilation can reduce venous return. [[K7 s. 1288]] Sympathoadrenal activation and antidiuretic hormone release also have an indirect effect. [[K7 s. 1288]]</p></div></div>
<p>All maintenance agents are acceptable; sevoflurane given for a long time at low gas flow is a possible exception. [[K7 s. 1288]] Many of these adverse effects can be prevented or reversed by giving enough intravenous fluid to keep the intravascular volume normal or slightly above normal. [[K7 s. 1288]]</p>
<p>High doses of phenylephrine and noradrenaline (norepinephrine), which have predominantly α-adrenergic effects, can adversely affect renal function. [[K7 s. 1288]] Until measures such as transfusion are taken to correct the cause of hypotension, small intermittent doses of vasoconstrictor or short infusions can help to maintain renal blood flow. [[K7 s. 1288]]</p>
<p>In patients with pre-existing AKI or renal failure and in those at risk of AKI, the authors use non-invasive monitoring of stroke volume and cardiac output when giving fluid. [[K7 s. 1289]] The concern about fluid overload is justified; however, in a patient with normal diuresis, an acute problem is rare with replacement matched to need and with monitoring. [[K7 s. 1289]] The authors emphasise that the consequences of excess fluid load are easier to treat than the consequences of AKI or renal failure. [[K7 s. 1289]]</p></section>
<section class="wrap blk ders-sec" id="kl11c-vaka"><h2>Case · New-onset hypertension</h2>
<div class="card"><p>A 59-year-old man has recently developed hypertension; a stent is planned for a left renal artery stenosis and his preoperative blood pressure is measured as 180/110 mmHg. [[K7 s. 1289]]</p></div>
${kl11cSekil('darlik','Site of the plaque in the left renal artery and the kidney it affects')}
<p>Unilateral or bilateral stenosis reduces the perfusion pressure distal to the lesion and triggers renin release from the juxtaglomerular apparatus. [[K7 s. 1289]] Rising circulating angiotensin II causes peripheral vasoconstriction and aldosterone causes sodium retention; as a result, systemic hypertension is often severe. [[K7 s. 1289]] <a href="#/dersler/fizyoloji/67">Renal anatomy and blood flow</a></p>
<h3>Which findings suggest stenosis?</h3>
<ul><li><b>Pattern of onset.</b> According to most studies, 2–5% of hypertension cases are of renovascular origin. [[K7 s. 1289]] The typical history is a relatively sudden onset before the age of 35 or after the age of 55; in a previously hypertensive patient, accelerated or malignant hypertension can develop at any age. [[K7 s. 1289]]</li>
<li><b>Distribution.</b> About two thirds have proximal atheroma; these are typically men older than 55 years. [[K7 s. 1290]] In the remaining third or so, the stenosis is more distal; the cause is an arterial wall malformation in the form of fibromuscular hyperplasia (dysplasia), seen mostly in women younger than 35 years. [[K7 s. 1290]] In 30–50% of patients with renovascular hypertension the stenosis is bilateral. [[K7 s. 1290]]</li>
<li><b>Rarer causes.</b> Dissecting aneurysm, embolism, polyarteritis nodosa, radiation, trauma, external compression by retroperitoneal fibrosis or tumour, and renal artery hypoplasia can cause stenosis. [[K7 s. 1290]]</li>
<li><b>Secondary hyperaldosteronism.</b> Sodium retention can present with oedema; metabolic alkalosis and hypokalaemia may be seen. [[K7 s. 1290]] Hypokalaemia can lead to muscle weakness, polyuria and even tetany. [[K7 s. 1290]]</li></ul>
<p>Renovascular hypertension is one of the few causes of hypertension that can be corrected by surgical or mechanical intervention; other examples are coarctation of the aorta, phaeochromocytoma, Cushing’s disease and primary hyperaldosteronism. [[K7 s. 1289]]</p>
<h3>From suspicion to definitive diagnosis</h3>
<p>A bruit in the mid-abdomen may accompany the history; the diagnosis is confirmed by laboratory tests and imaging. [[K7 s. 1290]] Renal arteriography makes the definitive diagnosis, and percutaneous balloon angioplasty with a stent can be performed in the same session. [[K7 s. 1290]]</p>
<p>Arteriography shows the anatomical stenosis; the functional effect of this stenosis on the kidney is a separate question. [[K7 s. 1290]] To investigate this effect, both renal veins can be selectively catheterised and the plasma renin activity measured in the blood from each kidney. [[K7 s. 1290]] The restenosis rate at one year after angioplasty is estimated at below 15%; patients unsuitable for angioplasty and a stent are referred for surgery. [[K7 s. 1290]]</p></section>
<section class="wrap blk ders-sec" id="kl11c-girisim"><h2>Anaesthetic plan for revascularisation</h2>
<p class="intro">Before the procedure, arterial pressure is ideally well controlled; in open surgery, the anaesthetic technique is generally determined by the patient’s cardiovascular function. [[K7 s. 1290–1292]]</p>
${kl11cSekil('girisim_res','Percutaneous stent placement in the left renal artery')}
${kl11cSekil('girisim','Stenting, open surgery and postoperative monitoring')}
<h3>Should this patient proceed directly to stenting?</h3>
<p>The book does not use this pressure value as a numerical threshold for the decision to intervene; it recommends first optimising medical treatment and controlling arterial pressure as well as possible. [[K7 s. 1290–1291]]</p>
<p>When hypertension is not well controlled, marked hypertension, hypotension, myocardial ischaemia and arrhythmias are more frequent during surgery. [[K7 s. 1290–1291]] Assess pre-existing renal impairment and correct metabolic abnormalities such as hypokalaemia. [[K7 s. 1291]] If indicated, the presence and severity of coexisting atherosclerosis are assessed according to the ACC/AHA approach. [[K7 s. 1291]]</p>
<div class="cols"><div class="card"><h4>To control pressure</h4><p>Because renin release is mediated partly through β₁ receptors, the β-blockers commonly used in the perioperative period are particularly effective. [[K7 s. 1291]] Although parenteral selective metoprolol or esmolol would be expected to be more effective, nonselective agents appear to be similarly effective. [[K7 s. 1291]] Esmolol can be preferred during surgery because of its short half-life and titratability; among the direct vasodilators, clevidipine and nicardipine are also useful. [[K7 s. 1291]]</p></div>
<div class="card"><h4>How the side of the stenosis affects drug choice</h4><p>If both renal arteries are narrowed, or only one kidney is functioning and the stenosis is in its artery, ACE inhibitors and angiotensin receptor blockers are contraindicated. [[K7 s. 1291]] In these patients both drug groups can precipitate renal failure. [[K7 s. 1291]]</p></div></div>
<h3>Open surgical options</h3>
<ul><li>Transaortic renal endarterectomy or aortorenal bypass with a saphenous vein, synthetic graft or segment of hypogastric artery can be performed. [[K7 s. 1291]]</li>
<li>A bypass can be made to the left renal artery from the splenic artery, and to the right renal artery from the hepatic or gastroduodenal artery. [[K7 s. 1291]]</li>
<li>The segment containing the stenosis can be resected and the renal artery re-anastomosed to the aorta; nephrectomy is rarely performed. [[K7 s. 1291]]</li></ul>
<h3>Monitoring and protecting the kidney in open surgery</h3>
<ul><li><b>Bleeding and clamp.</b> The possibility of major blood loss makes large-bore intravenous access mandatory; heparinisation increases blood loss. [[K7 s. 1292]] Depending on the technique, cross-clamping of the aorta and the associated haemodynamic changes can make management difficult. [[K7 s. 1292]]</li>
<li><b>Pressure and flow.</b> Continuous intra-arterial pressure monitoring is used in all open procedures; central venous pressure monitoring is often helpful. [[K7 s. 1292]] If ventricular function is poor, goal-directed haemodynamic and fluid therapy with arterial pulse contour analysis, oesophageal Doppler or transoesophageal echocardiography should be considered; this approach may be appropriate in most patients. [[K7 s. 1292]]</li>
<li><b>Ischaemia.</b> Adequate hydration, cardiac output and arterial pressure are maintained to protect both the kidney on the side of the stenosis and the unaffected kidney. [[K7 s. 1292]] Topical cooling can be applied to the affected kidney during the anastomosis. [[K7 s. 1292]]</li></ul>
<p>The reported operative mortality is 1–6%, and most deaths are related to myocardial infarction. [[K7 s. 1292]] The authors note that this may reflect the relatively high frequency of coronary artery disease in elderly patients with renovascular hypertension. [[K7 s. 1292]]</p></section>
<section class="wrap blk ders-sec" id="kl11c-p1"><h2>Part I · Multiple true–false</h2><p>Evaluate each statement independently.</p>
<div data-viz="mtf" data-q="kl11c-1"></div><div data-viz="mtf" data-q="kl11c-2"></div><div data-viz="mtf" data-q="kl11c-3"></div></section>
<section class="wrap blk ders-sec" id="kl11c-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Stent in the left renal artery</h3><p>A 59-year-old man with newly diagnosed hypertension is being prepared for a stent in his left renal artery; his pressure is 180/110 mmHg. [[K7 s. 1289]] How do you explain this finding? Describe your anaesthetic plan from before the procedure to recovery.</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Link the fall in post-stenotic perfusion pressure to renin release, vasoconstriction and sodium retention. [[K7 s. 1289]]</li>
<li>Look for hypokalaemia and renal impairment; control the pressure before the procedure and assess atherosclerosis as indicated. [[K7 s. 1290–1291]]</li>
<li>Explain beta blockade on the basis of the β₁ effect on renin release; state the risk of ACE inhibitors in bilateral stenosis or stenosis of the artery supplying the only functioning kidney. [[K7 s. 1291]]</li>
<li>Justify local anaesthesia and sedation for the stent, and large-bore venous access and continuous arterial pressure monitoring for open surgery. [[K7 s. 1291–1292]]</li>
<li>Reduce the risk of ischaemia in both kidneys by maintaining hydration, cardiac output and arterial pressure. [[K7 s. 1292]]</li>
<li>Continue close monitoring in the early period because of labile pressure, and remember the association of operative deaths with myocardial infarction. [[K7 s. 1292]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Divide the diagram starting from the renal artery stenosis into two arms at the level of angiotensin II and aldosterone; show the contribution of each arm to hypertension. [[K7 s. 1289]]</div>
<h3>Possible additional questions</h3><ul><li>Which investigation confirms the stenosis, and what question does sampling from both renal veins answer?</li><li>How do heparinisation and aortic clamping affect your preparation for open revascularisation?</li><li>Why might renal perfusion remain low in a patient whose pressure has improved after induction?</li></ul></section>
<section class="wrap blk ders-sec" id="kl11c-ozet"><h2>Summary</h2><ul class="ozet">
<li>Keep the cuff away from the arm with the fistula and adjust the induction dose to the patient’s circulating volume. [[K7 s. 1284–1285]]</li>
<li>Choose the intubation drug according to potassium; during maintenance, consider cardiac output and the effect of ventilation on acid–base balance. [[K7 s. 1285]]</li>
<li>The composition of the fluid matters as much as its volume; hyperkalaemia and hypochloraemic alkalosis require different choices. [[K7 s. 1285–1286]]</li>
<li>To protect perfusion in a kidney with reduced reserve, correct the volume deficit before induction; do not rely on urine output alone. [[K7 s. 1286–1288]]</li>
<li>Hypertension may resolve after renal revascularisation, but arterial pressure requires close monitoring in the early postoperative period. [[K7 s. 1292]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="11c"></div>
<nav class="ders-gec"><a href="#/dersler/klinik/11b">← Systemic effects of acute and chronic renal failure and preoperative preparation</a><a href="#/dersler/klinik/12a">Next: Cystoscopy, lithotomy position, TURP syndrome and lithotripsy →</a></nav></section>`
};
