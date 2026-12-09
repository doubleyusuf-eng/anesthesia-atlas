VERI.sorular = VERI.sorular || {};
VERI.sorular['kl24b-1'] = {
  no: 1, kok: 'Prophylaxis and surgical stress', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 2103–2105]]',
  onermeler: [
    {t:'The first dose of intravenous prophylactic antibiotic is given within the hour after skin incision.', d:false, n:'The first dose is given within one hour before incision. [[K7 s. 2103]]'},
    {t:'Peripheral glucose uptake may fall during surgical stress.', d:true, n:'In transient insulin resistance, peripheral uptake falls while endogenous glucose production rises. [[K7 s. 2104]]'},
    {t:'When a neuraxial block is planned, the timing of antithrombotic administration is important because of the risk of epidural haematoma.', d:true, n:'Antithrombotic administration and the timing of the neuraxial procedure are planned together. [[K7 s. 2103]]'},
    {t:'A lumbar epidural usually provides adequate segmental analgesia for an abdominal incision.', d:false, n:'For an abdominal incision, the segmental coverage of a lumbar epidural is often inadequate. [[K7 s. 2105]]'},
    {t:'Adding an epidural to minimally invasive surgery routinely shortens hospital stay.', d:false, n:'In this setting the benefit is uncertain, and in some patients the stay may be prolonged. [[K7 s. 2105]]'}
  ]
};
VERI.sorular['kl24b-2'] = {
  no: 2, kok: 'Choice of analgesia and recovery', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 2106–2112]]',
  onermeler: [
    {t:'Epidural local anaesthetic with low-dose opioid gives better analgesia on movement than systemic opioids.', d:true, n:'The advantage has been reported both at rest and during movement. [[K7 s. 2106]]'},
    {t:'In colorectal surgery, spinal analgesia also reduced the inflammatory response compared with systemic opioids.', d:false, n:'In the comparison, cortisol and glucose were lower, while the inflammatory response was similar. [[K7 s. 2109]]'},
    {t:'Intravenous lidocaine has antihyperalgesic properties.', d:true, n:'The book reports analgesic, antihyperalgesic and anti-inflammatory effects. [[K7 s. 2109]]'},
    {t:'When significant pain is expected after a procedure, intraoperative remifentanil is associated with acute opioid tolerance.', d:true, n:'Hyperalgesia and increased postoperative analgesic requirements have also been reported in these patients. [[K7 s. 2111]]'},
    {t:'The multicentre trial of opioid substitution with dexmedetomidine was completed without safety problems.', d:false, n:'Safety concerns in the dexmedetomidine arm led to early termination of the trial. [[K7 s. 2111–2112]]'}
  ]
};
VERI.sorular['kl24b-3'] = {
  no: 3, kok: 'Tissue oxygenation and goal-directed fluid therapy', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 2112–2115]]',
  onermeler: [
    {t:'A 1.9 °C fall in core temperature triples the rate of wound infection.', d:true, n:'The book reports this increase for surgical wound infection. [[K7 s. 2112]]'},
    {t:'In the RELIEF trial, acute kidney injury was more frequent in the liberal arm.', d:false, n:'Acute kidney injury is more frequent with restrictive fluid administration. [[K7 s. 2113]]'},
    {t:'Stroke volume variation is one of the measures that can be monitored in goal-directed therapy.', d:true, n:'Stroke volume variation and pulse pressure variation can contribute to haemodynamic assessment. [[K7 s. 2114]]'},
    {t:'In the book\'s replacement table, insensible loss in an open abdomen is given as 1 mL/kg/h.', d:true, n:'This loss corresponds to 1 mL/kg/h of balanced crystalloid with an open abdomen and 0.5 mL/kg/h with a closed abdomen. [[K7 s. 2115]]'},
    {t:'Early mobilisation improves oxygenation of peripheral tissues.', d:true, n:'Avoiding bed rest improves central and peripheral oxygenation and may also reduce the risk of deep vein thrombosis. [[K7 s. 2113]]'}
  ]
};

// Şekiller bu açıklamaları seçimle gösterir. Şekil yüklenirken metin de okunabilir.
const KL24B_YOLLAR = {
  zaman: [
    {ad:'Colorectal preparation', yol:['Mechanical bowel preparation','24 h before surgery','Oral antibiotic'], metin:'In large national databases, patients who received oral antibiotics 24 h before colorectal surgery together with mechanical bowel preparation had fewer surgical site infections. [[K7 s. 2103]] The comparison groups were mechanical preparation only and no mechanical preparation. [[K7 s. 2103]]'},
    {ad:'Incision', yol:['Skin incision plan','Within 1 h before incision','Intravenous antibiotic'], metin:'Choosing an appropriate antibiotic and giving it intravenously within one hour before skin incision reduces the risk of surgical site infection. [[K7 s. 2103]]'},
    {ad:'Prolonged surgery', yol:['Duration and estimated blood loss','Consider the plasma half-life','Redose if needed'], metin:'In a long procedure, time the repeat dose according to the antibiotic\'s plasma half-life and the estimated blood loss, to maintain adequate tissue concentration. [[K7 s. 2103]]'},
    {ad:'Stopping time', yol:['End of surgery','Usually stop within 24 h','Up to 48 h in cardiothoracic surgery'], metin:'Antibiotic prophylaxis against surgical site infection is stopped within 24 h after surgery. [[K7 s. 2103]] In the guidelines cited by the book, the duration may extend to 48 h after surgery in cardiothoracic patients. [[K7 s. 2103]]'}
  ],
  stres: [
    {ad:'Metabolic response', yol:['Incision and invasive procedure','Transient insulin resistance','Peripheral glucose uptake falls'], metin:'Invasive procedures after incision also stimulate the neuroendocrine, metabolic, inflammatory and immune responses. [[K7 s. 2104]] Catabolism may be accompanied by reversible insulin resistance, recognised by increased endogenous glucose production and decreased peripheral uptake. [[K7 s. 2104]]'},
    {ad:'Surgical approach', yol:['Less invasive procedure','Milder surgical stress','Fewer surgical complications'], metin:'When the same procedure is compared with the open approach, surgical site infections in particular are less frequent with laparoscopy. [[K7 s. 2104]] After laparoscopy, pain is less, respiratory function is better, and morbidity is lower in older patients. [[K7 s. 2104]]'},
    {ad:'Neural block', yol:['Spinal or epidural local anaesthetic','Interruption of nociceptive transmission','Attenuated stress response'], metin:'Neuraxial local anaesthetics block surgical nociceptive stimuli and thereby attenuate the metabolic, inflammatory and neuroendocrine response. [[K7 s. 2105]]'}
  ],
  blok: [
    {ad:'Lidocaine', yol:['Intrathecal local anaesthetic','Lidocaine 30–40 mg','A lipophilic opioid may be added'], metin:'One of the small-dose options for spinal anaesthesia is intrathecal lidocaine 30–40 mg. [[K7 s. 2108]] Fentanyl 10–25 µg or sufentanil 5–10 µg can be used as the lipophilic intrathecal opioid. [[K7 s. 2109]]'},
    {ad:'Bupivacaine', yol:['Intrathecal local anaesthetic','Bupivacaine 3–10 mg','A lipophilic opioid may be added'], metin:'The range given for small-dose intrathecal bupivacaine is 3–10 mg. [[K7 s. 2108]] At this dose, with intrathecal fentanyl 10–25 µg or sufentanil 5–10 µg, motor block is limited while analgesia may be prolonged. [[K7 s. 2108–2109]]'},
    {ad:'Ropivacaine', yol:['Intrathecal local anaesthetic','Ropivacaine 5–10 mg','A lipophilic opioid may be added'], metin:'The other option is intrathecal ropivacaine 5–10 mg combined with fentanyl 10–25 µg or sufentanil 5–10 µg. [[K7 s. 2108–2109]]'},
    {ad:'Peripheral block', yol:['Single injection or continuous infusion','Afferent nociceptive transmission is interrupted','Systemic opioid requirement falls'], metin:'Peripheral nerve block with local anaesthetic facilitates recovery by reducing the need for systemic opioids and the adverse effects of these drugs. [[K7 s. 2109]] When choosing the drug, dose and concentration, prolonged motor block is avoided so that mobilisation and discharge are not delayed. [[K7 s. 2109]]'}
  ],
  ilac: [
    {ad:'IV lidocaine', yol:['Colorectal surgery or prostatectomy','Continuous infusion after a bolus','Reduced opioid requirement'], metin:'In colorectal and radical retropubic prostate surgery, intravenous lidocaine provides adequate analgesia while reducing opioid and general anaesthetic requirements. [[K7 s. 2109]] Earlier return of bowel function and faster discharge have also been reported. [[K7 s. 2109]]'},
    {ad:'β-blocker', yol:['Laryngoscopy and intubation','Suppression of the sympathetic response','Haemodynamic stability'], metin:'Beta-blockers limit the sympathetic response to laryngoscopy and intubation, and the rise in circulating catecholamines during surgical stress. [[K7 s. 2110]] In patients at risk undergoing non-cardiac surgery, they have been shown to prevent cardiovascular events and to support haemodynamic stability during surgery and emergence. [[K7 s. 2110]]'},
    {ad:'α₂-agonist', yol:['Clonidine or dexmedetomidine','Anaesthetic and analgesic effect','Risk of hypotension and bradycardia'], metin:'Both α₂-agonists have anaesthetic and analgesic effects, and hypotension and bradycardia have been reported with both. [[K7 s. 2110]] The role of dexmedetomidine in an enhanced recovery programme has been studied only to a limited extent. [[K7 s. 2110]]'}
  ],
  derlenme: [
    {ad:'Risk of nausea', yol:['Preoperative risk classification','Propofol TIVA for patients at high risk','Multimodal prevention'], metin:'When the risk of postoperative nausea and vomiting (PONV) is high, total intravenous anaesthesia (TIVA) with propofol is often part of a multimodal approach. [[K7 s. 2111]]'},
    {ad:'Expectation of severe pain', yol:['Intraoperative remifentanil','Hyperalgesia and acute tolerance','Greater postoperative analgesic requirements'], metin:'In a patient expected to have severe postoperative pain, remifentanil use has been associated with opioid-induced hyperalgesia, acute tolerance and increased analgesic requirements. [[K7 s. 2111]]'},
    {ad:'Opioid substitution', yol:['Non-cardiac surgery','Dexmedetomidine infusion','Bradycardia and hypoxia'], metin:'In a multicentre randomised trial, giving dexmedetomidine instead of intraoperative opioid reduced PONV and opioid consumption. [[K7 s. 2111–2112]] However, the risk of bradycardia and hypoxia increased, stay in the recovery unit was prolonged, and the trial was stopped early because of safety concerns. [[K7 s. 2111–2112]]'}
  ],
  doku: [
    {ad:'Heat loss', yol:['Core temperature falls','Cellular immune response is suppressed','Risk of wound infection rises'], metin:'Hypothermia increases sympathetic discharge and suppresses cellular immunity, thereby increasing the risk of cardiovascular morbidity and wound infection. [[K7 s. 2112]] A 1.9 °C fall in core temperature triples the incidence of surgical wound infection. [[K7 s. 2112]]'},
    {ad:'Oxygen supplementation', yol:['Inspired oxygen > 60%','Arterial and subcutaneous O₂ rise','Benefit of routine high FiO₂ uncertain'], metin:'In early studies, inspired oxygen above 60% during surgery and for 2 h afterwards raised arterial and subcutaneous oxygen tension. [[K7 s. 2112]] In these studies, wound infection and PONV appeared to decrease without an increase in atelectasis or hypercapnia. [[K7 s. 2112]]'},
    {ad:'Mobilisation', yol:['Shorten bed rest','Central and peripheral oxygenation rise','Risk of deep vein thrombosis may fall'], metin:'Regional techniques reduce vascular resistance, may improve peripheral perfusion and oxygenation, and may lower the risk of deep vein thrombosis. [[K7 s. 2112]] Early mobilisation improves central and peripheral oxygenation and may also reduce the risk of thrombosis. [[K7 s. 2113]]'}
  ],
  sivi: [
    {ad:'Restrictive arm', yol:['RELIEF · isotonic crystalloid','≤5 mL/kg/sa','Acute kidney injury more frequent'], metin:'In RELIEF, described in the book as the largest multicentre randomised trial addressing this question, restrictive therapy with isotonic crystalloids (≤5 mL/kg/h) was compared with more liberal therapy (8 mL/kg/h) in patients undergoing major surgery. [[K7 s. 2113]] Acute kidney injury was more frequent in the restrictive arm. [[K7 s. 2113]]'},
    {ad:'Liberal arm', yol:['RELIEF · isotonic crystalloid','8 mL/kg/sa','Weight gain <2 kg at 24 h'], metin:'Although more fluid was given in the liberal arm, weight gain at 24 h remained below 2 kg and postoperative outcomes were not worse. [[K7 s. 2113]]'},
    {ad:'Fluid overload', yol:['Especially excess crystalloid','Reduced tissue oxygenation','Oedema and delayed healing'], metin:'Excessive fluid overload often causes a weight gain of 3–6 kg and can make postoperative mobilisation difficult. [[K7 s. 2113]] Compare this observation with the measured weight change in the liberal arm of RELIEF. [[K7 s. 2113]]'}
  ],
  kayip: [
    {ad:'Insensible loss', yol:['Extracellular loss','Isotonic balanced crystalloid','Closed 0.5 · open 1 mL/kg/h'], metin:'In the book\'s first replacement table, the crystalloid replacement rate for insensible loss is 0.5 mL/kg/h if the abdomen is closed and 1 mL/kg/h if it is open. [[K7 s. 2115]]'},
    {ad:'Urine output', yol:['Patient with healthy kidneys','Measured urine volume','Isotonic balanced crystalloid'], metin:'In the table, initial replacement in patients with normal renal function is based on measured urine output, using an isotonic balanced crystalloid. [[K7 s. 2115]]'},
    {ad:'Blood loss', yol:['Significant intravascular loss','Estimated blood loss','Balanced iso-oncotic colloid'], metin:'The book states that iso-oncotic colloid is often used for physiologically significant blood loss. [[K7 s. 2114]] In the first replacement table, the amount of colloid in a balanced solution is determined by the estimated blood loss. [[K7 s. 2115]]'},
    {ad:'Additional preload deficit', yol:['Remaining preload deficit','Clinical assessment','Adjust the colloid amount'], metin:'For the additional preload deficit, clinical estimation determines the colloid amount. [[K7 s. 2115]] Where possible, the book recommends assessment with advanced monitoring such as PiCCO or oesophageal Doppler. [[K7 s. 2115]]'}
  ]
};

const KL24B_BOLGELER = [
  {ad:'Thoracic surgery', metin:'The figure shows the upper part of the thoracic region for thoracotomy, pectus repair and thoracic aortic aneurysm repair. [[K7 s. 2108]]'},
  {ad:'Upper abdominal surgery', metin:'The middle part of the thoracic region is marked for oesophagectomy, gastrectomy, pancreatectomy and liver resection. [[K7 s. 2108]]'},
  {ad:'Lower abdominal surgery', metin:'The lower thoracic region is shown for abdominal aortic aneurysm repair, colectomy, bowel resection and abdominoperineal resection. [[K7 s. 2108]]'}
];
const kl24bSekil = (ad, baslik) => {
  const metinler = KL24B_YOLLAR[ad] || KL24B_BOLGELER;
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl24b_${ad}">${metinler.map(m => `<p>${m.metin}</p>`).join('')}</div><p class="viz-cap" aria-live="polite"></p></div>`;
};

const KL24B_NAV = [
  ['korunma','Prophylaxis'], ['stres','Surgical stress'], ['epidural','Epidural'], ['spinal','Spinal and peripheral block'],
  ['ilac','IV adjuvants'], ['derlenme','Anaesthesia and PONV'], ['doku','Heat and oxygen'], ['sivi','Fluid balance'],
  ['hedef','Goal-directed therapy'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
];
const kl24bKartlar = satirlar => `<dl class="kl24b-kartlar">${satirlar.map(([ad,metin]) => `<div><dt>${ad}</dt><dd>${metin}</dd></div>`).join('')}</dl>`;

SAYFALAR['dersler/klinik/24b'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 24 · Lesson 24b',
  baslik:'Intraoperative ERAS strategies: stress response, regional anaesthesia and goal-directed fluid therapy',
  lede:'Which epidural level would you choose for an open colectomy? What changes when the same procedure is performed laparoscopically? Which findings would you use to justify your fluid management at the end of surgery?',
  html:`<nav class="wrap ders-nav" aria-label="In this lesson">${KL24B_NAV.map(([id,ad],i) => `<button type="button" data-scroll="kl24b-${id}"><span>${i+1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl24b-korunma"><h2>What prophylaxis is needed before incision?</h2>
<p class="intro">Time the antibiotic in relation to skin incision and the antithrombotic drug in relation to the planned neuraxial procedure. [[K7 s. 2103]]</p>
${kl24bSekil('zaman','Antibiotic timeline')}
<h3>If a neuraxial procedure is planned</h3><p>Antithrombotic prophylaxis reduces perioperative venous thromboembolism and the associated morbidity and mortality. [[K7 s. 2103]] Pneumatic compression devices and anticoagulant drugs are commonly used options. [[K7 s. 2103]] In a patient who will have a neuraxial technique, the timing of the antithrombotic drug is especially important to reduce the risk of epidural haematoma. [[K7 s. 2103]] For regional anaesthesia in an anticoagulated patient, the book refers to the international recommendations in the neuraxial anaesthesia chapter for drug-specific timing. [[K7 s. 2103]]</p></section>

<section class="wrap blk ders-sec" id="kl24b-stres"><h2>From surgical stimulus to insulin resistance</h2>
<p class="intro">The magnitude of the stress response is related to the intensity of the surgical stimulus, hypothermia and psychological stress. [[K7 s. 2104]]</p>
${kl24bSekil('stres','Pathway from surgical stimulus to glucose response')}
<div class="viz"><div class="viz-head"><h3>Open laparotomy and laparoscopic ports</h3></div><div data-viz="kl24b_karin"></div><p class="viz-cap">Small port incisions reduce surgical tissue trauma and the stress response. [[K7 s. 2104]]</p></div>
<p>The stress response can impair organ function and worsen perioperative outcomes. [[K7 s. 2104]] The aim of maintaining normothermia, using neural blockade and choosing a less invasive procedure is to limit this response and thereby lower the risk of organ dysfunction and complications. [[K7 s. 2104]]</p>
<p>The data on the safety of minimally invasive procedures are based on the results of surgeons with adequate training and experience. [[K7 s. 2104]] The benefit of including laparoscopy in a recovery programme extends to the long term as well. [[K7 s. 2104]] Robotic surgery, specimen extraction through a natural orifice in laparoscopy, endoscopic procedures and minimally invasive orthopaedic surgery are other developments that reduce stress. [[K7 s. 2104]]</p></section>

<section class="wrap blk ders-sec" id="kl24b-epidural"><h2>For which incisions is epidural analgesia appropriate?</h2>
<p class="intro">Thoracic epidural analgesia (TEA) with local anaesthetic is recommended in major open thoracic and abdominal surgery. [[K7 s. 2105]]</p>
${kl24bSekil('omurga','Epidural catheter level by surgical site')}
<p>In open surgery, TEA provides effective analgesia, facilitates mobilisation and physiotherapy, and reduces both the incidence and the severity of ileus. [[K7 s. 2105]] In minimally invasive surgery this advantage is less certain, and the epidural may delay recovery and prolong the stay in some patients. [[K7 s. 2105]]</p>
<p>A lumbar epidural is not recommended for an abdominal incision because it is often segmentally inadequate. [[K7 s. 2105]] Urinary retention increases the need for a catheter and the risk of urinary tract infection. [[K7 s. 2105]] Sensory and motor block in the legs delays mobilisation and recovery and increases the risk of falls. [[K7 s. 2105]]</p>
<h3>Which techniques have been used in programmes?</h3>
<p>The cards give the surgical route, the options used and the reported length of hospital stay together. [[K7 s. 2106]] TAP is the transversus abdominis plane block. [[K7 s. 2106]]</p>
${kl24bKartlar([
 ['Colorectal resection · 2–4 days','TEA, intrathecal analgesia, ropivacaine infusion into the preperitoneal wound, intraperitoneal local anaesthetic, IV lidocaine or TAP block in laparotomy or laparoscopy. [[K7 s. 2106]]'],
 ['Hernia repair · 2–4 hours','Local infiltration, ilioinguinal nerve block or TAP block in open repair. [[K7 s. 2106]]'],
 ['Gastrectomy · 3–4 days','TEA, wound infusion of local anaesthetic or subcostal TAP block in laparotomy or laparoscopy. [[K7 s. 2106]]'],
 ['Thoracic surgery · 1–4 days','TEA or intercostal block in thoracotomy. [[K7 s. 2106]]'],
 ['Oesophageal or open aortic surgery · 3–5 days','TEA for laparotomy in both procedures. [[K7 s. 2106]]'],
 ['Liver surgery · 4 days','TEA, intrathecal analgesia or wound infusion of local anaesthetic in laparotomy. [[K7 s. 2106]]'],
 ['Pancreaticoduodenectomy · 5–8 days','TEA, wound infusion of local anaesthetic or TAP block in laparotomy or laparoscopy. [[K7 s. 2106]]'],
 ['Nephrectomy · 2–4 days','TEA in laparotomy or laparoscopy. [[K7 s. 2106]]'],
 ['Hysterectomy · 1–2 days','TAP block in laparotomy or laparoscopy. [[K7 s. 2106]]'],
 ['Radical cystectomy · 5–7 days','TEA or wound infusion of local anaesthetic in laparotomy. [[K7 s. 2106]]'],
 ['Hip or knee arthroplasty · 1–3 days','Continuous peripheral nerve block (femoral and sciatic) or high-volume periarticular infiltration in open surgery. [[K7 s. 2106]]']
])}
<h3>How does the choice of drugs affect the outcome of a thoracic epidural infusion?</h3>
<p>Combining low-dose opioid with local anaesthetic by the epidural route gives better analgesia than systemic opioid both at rest and on movement. [[K7 s. 2106]] Reducing systemic opioid use and the associated side effects means that oral feeding, mobilisation and exercise can start earlier, and loss of body mass is limited. [[K7 s. 2106]]</p>
${kl24bKartlar([
 ['Local anaesthetic alone','With 0.125% bupivacaine, nausea and vomiting, pruritus, sedation and respiratory depression decrease while hypotension and motor block increase. [[K7 s. 2107]]'],
 ['Low-concentration mixtures','0.1% or 0.05% bupivacaine can each be paired with hydromorphone 5–10 µg/mL or fentanyl 2–5 µg/mL. [[K7 s. 2107]]'],
 ['Another mixture','Hydromorphone 20 µg/mL or fentanyl 5–10 µg/mL can be added to 0.05% bupivacaine. [[K7 s. 2107]] The book states that in all three of these combined regimens both haemodynamic and opioid-related side effects are reduced. [[K7 s. 2107]]'],
 ['Opioid alone','With hydromorphone 20–40 µg/mL, hypotension and motor block decrease while nausea and vomiting, pruritus, sedation and respiratory depression increase. [[K7 s. 2107]]']
])}
<p>Epidural analgesia attenuates the postoperative hyperglycaemic response and facilitates the use of exogenously administered glucose. [[K7 s. 2106]] Thus insulin resistance is limited, amino acid loss is prevented and lean body mass is preserved. [[K7 s. 2106]]</p></section>

<section class="wrap blk ders-sec" id="kl24b-spinal"><h2>Preserving movement with spinal and peripheral block</h2>
<p class="intro">In fast-track surgery, particularly day-case surgery, prolonged motor block after spinal anaesthesia may delay recovery. [[K7 s. 2108–2109]]</p>
${kl24bSekil('blok','Choosing an intrathecal combination and a peripheral block')}
<p>In fast-track surgery, adding a lipophilic opioid to a small intrathecal dose of local anaesthetic can limit motor block while prolonging the duration of analgesia without delaying recovery. [[K7 s. 2108–2109]] Very short-acting intrathecal 2-chloroprocaine may speed the process further, but the book considers this use controversial. [[K7 s. 2109]]</p>
<p>Spinal opioids can cause nausea, pruritus and urinary retention. [[K7 s. 2109]] Clonidine is an option to avoid opioid side effects that can delay discharge. [[K7 s. 2109]] Adding intrathecal clonidine to local anaesthetic provided effective analgesia with less urinary retention than intrathecal morphine. [[K7 s. 2109]]</p>
<p>In colorectal surgery, patients given spinal local anaesthetic and morphine had lower cortisol and glucose than those given systemic opioid, while the inflammatory response was similar. [[K7 s. 2109]] In fast-track cardiac surgery, results are conflicting regarding the safety and efficacy of regional techniques, and further study is needed. [[K7 s. 2109]]</p>
<p>Review the mechanism of action of these drugs in the <a href="#/dersler/farmakoloji/11a">local anaesthetics lesson</a>.</p></section>

<section class="wrap blk ders-sec" id="kl24b-ilac"><h2>Intravenous lidocaine and adrenergic adjuvants</h2>
<p class="intro">When choosing a systemic adjuvant, the analgesic benefit, the type of surgery from which the evidence comes, and the circulatory effect are weighed together. [[K7 s. 2109–2110]]</p>
${kl24bSekil('ilac','Lidocaine dose and the adrenergic synapse')}
${kl24bKartlar([
 ['IV lidocaine · loading and maintenance','The bolus in the book is 100 mg or 1.5–2 mg/kg, followed by a continuous IV infusion of 1.5–3 mg/kg/h or 2–3 mg/min. [[K7 s. 2109]] It has analgesic, antihyperalgesic and anti-inflammatory effects. [[K7 s. 2109]] A short infusion may also be beneficial, but the most effective dose and duration have not been established for each procedure. [[K7 s. 2110]] The view that it may in some cases replace a regional block awaits confirmation within ERAS programmes. [[K7 s. 2109–2110]]'],
 ['Beta-blockade · metabolism and analgesia','The fall in energy requirement when adrenergic stimulation decreases may explain the anti-catabolic effect. [[K7 s. 2110]] In critically ill patients, a positive protein balance under beta-blockade with parenteral nutrition has been reported. [[K7 s. 2110]] IV esmolol reduces volatile anaesthetic requirement and minimum alveolar concentration. [[K7 s. 2110]] Postoperative pain intensity, opioid consumption and PONV may also decrease, but its role as an adjuvant analgesic within ERAS is not established. [[K7 s. 2110]]'],
 ['Beta-blockade · decision to start','Beta-blocker therapy should not be initiated perioperatively to prevent cardiac events because this strategy increases the risk of death and stroke. [[K7 s. 2110]]'],
 ['Clonidine · duration of block','Postoperative pain, opioid consumption and opioid-related side effects decrease, and neuraxial and peripheral local anaesthetic block is prolonged. [[K7 s. 2110]] In fast-track cardiovascular surgery, spinal morphine with clonidine shortens the time to extubation, provides effective analgesia and improves the quality of recovery. [[K7 s. 2110]]']
])}</section>

<section class="wrap blk ders-sec" id="kl24b-derlenme"><h2>Short-acting agents and prevention of nausea</h2>
<p class="intro">For PONV, which delays early feeding and recovery, classifying the risk before surgery makes it easier to choose a preventive strategy, irrespective of the type of procedure. [[K7 s. 2113]]</p>
${kl24bSekil('derlenme','Benefits and risks of the agent')}
<p>Intravenous propofol is preferred for deep sedation and induction of general anaesthesia in most procedures. [[K7 s. 2111]] Desflurane and sevoflurane can shorten emergence and stay in the recovery unit compared with other volatile agents, and may thereby reduce costs. [[K7 s. 2111]] The evidence that avoiding deep general anaesthesia with the bispectral index (BIS) reduces postoperative delirium and cognitive dysfunction is disputed. [[K7 s. 2111]]</p>
<p>Nitrous oxide can be added to other inhalational agents because it has rapid kinetics, is inexpensive and reduces both anaesthetic and analgesic requirements. [[K7 s. 2111]] Bowel distension can impair the laparoscopic view and PONV risk may rise, so its routine use has declined over the last thirty years. [[K7 s. 2111]]</p>
<p>Fentanyl, alfentanil and remifentanil can be used with propofol or inhalational agents and with regional or local techniques. [[K7 s. 2111]] In multimodal analgesia, reducing opioid requirements at every stage of the perioperative course aims to limit side effects and improve recovery. [[K7 s. 2111]]</p>
<p>Opioid-free anaesthesia has reduced PONV and postoperative opioid use compared with opioid-based anaesthesia. [[K7 s. 2111]] This approach may be considered in people at high risk of PONV, sleep apnoea or respiratory depression. [[K7 s. 2111]] Consensus guidelines exist for the prevention and treatment of PONV. [[K7 s. 2113]]</p></section>

<section class="wrap blk ders-sec" id="kl24b-doku"><h2>Normothermia and tissue oxygenation</h2>
<p class="intro">Suppression of thermoregulation by anaesthetics, a cool operating theatre and heat loss during the procedure can cause hypothermia in all surgical patients. [[K7 s. 2112]]</p>
${kl24bSekil('doku','Effect of heat, oxygen and vessel calibre on wound tissue')}
<p>The risk of hypothermia increases with the duration and extent of the procedure. [[K7 s. 2112]] Bleeding and transfusion requirements may increase, and because the metabolism of many anaesthetics slows, recovery may be markedly prolonged. [[K7 s. 2112]]</p>
<p>Impairment of lung function by surgical stress leads to arterial hypoxaemia, and peripheral vasoconstriction leads to local tissue hypoxia. [[K7 s. 2112]] Perioperative hypoxia can increase cardiovascular and cerebral complications and must therefore be prevented. [[K7 s. 2112]]</p>
<p>Although some clinical outcomes may improve with oxygen supplementation, the evidence is insufficient to recommend a routinely high inspired oxygen fraction. [[K7 s. 2112]] The meta-analysis cited in the book could not exclude the possibility of a 20% increase in mortality. [[K7 s. 2112]]</p></section>

<section class="wrap blk ders-sec" id="kl24b-sivi"><h2>How much fluid? Reading the RELIEF trial</h2>
<p class="intro">In major surgery, both overly restrictive and overly liberal fluid administration are associated with more frequent postoperative complications. [[K7 s. 2113]]</p>
${kl24bSekil('sivi','Crystalloid volume given in the RELIEF arms')}
<p>In observational studies there is wide variation between practitioners. [[K7 s. 2113]] Attention is usually directed to hypovolaemia, yet fluid excess and its consequences are harder to notice in the operating theatre and are probably more common. [[K7 s. 2113]]</p>
<ul><li><b>Lung.</b> Crystalloid loading in particular is associated with pulmonary oedema and pneumonia. [[K7 s. 2113]]</li>
<li><b>Wound and bowel.</b> Reduced tissue oxygenation, anastomotic leak, wound infection, postoperative ileus and prolonged stay have been reported. [[K7 s. 2113]]</li></ul>
<p>Based on the RELIEF results, the book targets a positive balance of 1–2 L at the end of surgery with isotonic balanced crystalloids in major non-cardiac surgery. [[K7 s. 2113]]</p></section>

<section class="wrap blk ders-sec" id="kl24b-hedef"><h2>Goal-directed fluid and haemodynamic therapy</h2>
<p class="intro">For patients at high surgical risk, the book emphasises fluid therapy adjusted to haemodynamic measurements to avoid both hypovolaemia and fluid excess. [[K7 s. 2114]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Loss</th><th>First choice</th><th>Amount</th></tr></thead><tbody>
<tr><td>Insensible (extracellular)</td><td>Isotonic balanced crystalloid</td><td>Closed abdomen 0.5 mL/kg/h, open 1 mL/kg/h [[K7 s. 2115]]</td></tr>
<tr><td>Urine (healthy kidneys)</td><td>Isotonic balanced crystalloid</td><td>Equal to the measured urine volume [[K7 s. 2115]]</td></tr>
<tr><td>Blood loss</td><td>Balanced iso-oncotic colloid</td><td>According to estimated blood loss [[K7 s. 2115]]</td></tr>
<tr><td>Additional preload deficit</td><td>Balanced iso-oncotic colloid</td><td>Clinical estimate; PiCCO or oesophageal Doppler where possible [[K7 s. 2115]]</td></tr>
</tbody></table></div>
${kl24bSekil('kayip','Loss and replacement in the fluid compartments')}
<div class="viz"><div class="viz-head"><h3>Flow monitoring with oesophageal Doppler</h3></div><div data-viz="kl24b_doppler"></div><p class="viz-cap">Oesophageal Doppler is one of the non-invasive methods used in goal-directed fluid management. [[K7 s. 2114]]</p></div>
<p>Heart rate, blood pressure, stroke volume, pulse pressure variation and stroke volume variation are included in the haemodynamic assessment. [[K7 s. 2114]] Non-invasive methods of measuring cardiac output such as pulse contour analysis of the arterial pressure waveform, transoesophageal echocardiography and oesophageal Doppler provide these measurements. [[K7 s. 2114]]</p>
<p>Isotonic balanced crystalloid is chosen for extracellular losses, while clinically significant blood loss is assessed separately. [[K7 s. 2114–2115]]</p></section>

<section class="wrap blk ders-sec" id="kl24b-p1"><h2>Part I · Multiple true–false</h2>
${[1,2,3].map(i => `<div class="viz"><div data-viz="mtf" data-q="kl24b-${i}"></div></div>`).join('')}</section>
<section class="wrap blk ders-sec" id="kl24b-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Open colectomy</h3><p>You are asked to present your ERAS plan for an open colectomy. What do you time before incision, which epidural level do you choose, and how do you monitor fluid therapy?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Give the IV antibiotic within the hour before incision and plan the timing of the antithrombotic drug in line with the neuraxial procedure. [[K7 s. 2103]]</li>
<li>Indicate the lower thoracic epidural level for colectomy. [[K7 s. 2108]] Explain the expected benefit in open surgery for analgesia, mobilisation and ileus. [[K7 s. 2105]]</li>
<li>Discuss the effects of motor block, urinary retention and systemic opioid side effects on recovery. [[K7 s. 2105–2106]]</li>
<li>Assess heat loss and the risk of PONV. [[K7 s. 2112–2113]] Guide replacement using haemodynamic measurements and the type of loss. [[K7 s. 2114–2115]]</li></ol>
<p class="note"><b>Draw/Explain.</b> Divide the extracellular and intravascular losses into two branches, and in each branch show the fluid and the measurement that determines the amount. [[K7 s. 2115]]</p>
<p><b>Follow-up questions.</b> How would the expected benefit of the epidural change if the same operation were performed laparoscopically? [[K7 s. 2105]] Which outcome in RELIEF warns against excessive restriction? [[K7 s. 2113]] Why would you not routinely choose a high oxygen fraction? [[K7 s. 2112]]</p></section>
<section class="wrap blk ders-sec" id="kl24b-ozet"><h2>Summary</h2><ul class="ozet">
<li>Neural block, normothermia and less invasive surgery attenuate the stress response. [[K7 s. 2104–2105]]</li>
<li>In open abdominal surgery, matching the epidural level to the incision supports analgesia and early movement. [[K7 s. 2105–2108]]</li>
<li>When reducing opioid use, also account for the respiratory and circulatory consequences of the drug chosen in its place. [[K7 s. 2111–2112]]</li>
<li>In major non-cardiac surgery, the book's target is a positive balance of 1–2 L at the end of surgery. [[K7 s. 2113]] For high-risk patients, choose fluid according to the haemodynamic response and the nature of the loss. [[K7 s. 2114–2115]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="24b"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/24a">← The evolution of ERAS and preoperative optimisation</a><a href="#/dersler/klinik/24c">Next: Postoperative multimodal analgesia, ileus prevention and ERAS implementation →</a></nav></section>`
};
