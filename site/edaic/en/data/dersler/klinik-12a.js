VERI.sorular = VERI.sorular || {};
VERI.sorular['kl12a-1'] = {
  no: 1, kok: 'Evaluate the statements about cystoscopy and the lithotomy position.', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 1297–1300]]',
  onermeler: [
    {t:'Venous return increases when the legs are lowered rapidly.', d:false, n:'Venous return and cardiac output fall rapidly. [[K7 s. 1299]]'},
    {t:'A support placed against the lateral side of the knee can cause loss of foot dorsiflexion.', d:true, n:'Pressure on the lateral side can injure the common peroneal nerve. [[K7 s. 1298]]'},
    {t:'A T10 sensory block is sufficient for cystoscopy.', d:true, n:'A spinal or epidural block reaching this level provides good operating conditions. [[K7 s. 1300]]'},
    {t:'The lithotomy position increases functional residual capacity.', d:false, n:'This capacity decreases and the risk of atelectasis increases. [[K7 s. 1299]]'},
    {t:'With saphenous nerve compression, numbness is expected on the lateral side of the calf.', d:false, n:'The numbness is on the medial side of the calf. [[K7 s. 1298]]'}
  ]
};
VERI.sorular['kl12a-2'] = {
  no: 2, kok: 'Evaluate the statements about transurethral resection of the prostate.', kagit:'Paper B · Clinical anaesthesia', kaynak:'[[K7 s. 1302–1306]]',
  onermeler: [
    {t:'Raising the irrigation bag increases the rate of fluid absorption.',d:true,n:'As the height increases, the irrigation pressure and the absorption rate increase. [[K7 s. 1303]]'},
    {t:'Using isotonic saline in bipolar resection prevents volume overload.',d:false,n:'Even when saline is used, the absorbed volume can overload the circulation. [[K7 s. 1304]]'},
    {t:'Use of glycine has been associated with transient blindness.',d:true,n:'Glycine has been reported as a possible cause in rare cases of transient blindness. [[K7 s. 1303]]'},
    {t:'Arterial pressure may rise in bladder perforation.',d:true,n:'Sudden hypertension or hypotension, especially with vagal bradycardia, suggests perforation. [[K7 s. 1304–1305]]'},
    {t:'A transient postoperative fall in haematocrit may reflect haemodilution.',d:true,n:'Absorbed irrigation fluid can lower the haematocrit through haemodilution. [[K7 s. 1306]]'}
  ]
};
VERI.sorular['kl12a-3'] = {
  no:3, kok:'Evaluate the statements about extracorporeal shock wave lithotripsy (ESWL) and kidney surgery.',kagit:'Paper B · Clinical anaesthesia',kaynak:'[[K7 s. 1306–1311]]',
  onermeler:[
    {t:'Pregnancy is a relative contraindication to ESWL.',d:false,n:'Pregnancy is a contraindication to ESWL. [[K7 s. 1306]]'},
    {t:'Synchronisation to the R wave completely prevents supraventricular arrhythmia.',d:false,n:'Supraventricular arrhythmia can develop despite synchronisation. [[K7 s. 1309–1310]]'},
    {t:'Air in the epidural space can scatter the energy of the shock wave.',d:true,n:'Use saline for the loss-of-resistance technique. [[K7 s. 1309]]'},
    {t:'Transient hypotension may develop on first entering the water bath.',d:true,n:'The first response in warmed water is vasodilatation. [[K7 s. 1308]]'},
    {t:'Raising the kidney rest can reduce cardiac output through compression of the vena cava.',d:true,n:'Inferior vena cava compression markedly reduces output in some patients. [[K7 s. 1311]]'}
  ]
};

const KL12A_NAV = [
  ['sistoskopi','Cystoscopy'],['litotomi','Lithotomy'],['turp','TURP'],['sendrom','TURP syndrome'],
  ['komplikasyon','Complications'],['tas','Stone treatment'],['eswl','ESWL anaesthesia'],['bobrek','Kidney surgery'],
  ['p1','Part I'],['p2','Part II'],['ozet','Summary']
];
// Aynı kaynaklı açıklama etkileşimli dalda ve açılabilir metin karşılığında okunur.
const KL12A_DALLAR = {
  secim: [
    ['Short cystoscopy','Day-case cystoscopy','15–20 dakika','Often general anaesthesia',
      'The duration of the procedure and the planned same-day discharge influence the choice of anaesthesia. [[K7 s. 1300]] The laryngeal mask is a commonly used airway option for short cystoscopy. [[K7 s. 1300]]'],
    ['Operative procedure','Biopsy or stent procedure','Interventional cystoscopy','Regional or general',
      'Using the cystoscope to place a catheter in the ureter, to move the catheter, to take a biopsy or to apply diathermy changes the anaesthetic requirement. [[K7 s. 1297]] General anaesthesia is usually necessary in children. [[K7 s. 1297]]'],
    ['Neuraxial block','Spinal or epidural','T10 sensory level','Sufficient for cystoscopy',
      'Cystoscopy can be performed with either technique. [[K7 s. 1300]] When rapid onset of dense sensory block is wanted, most anaesthetists choose the spinal technique. [[K7 s. 1300]]']
  ],
  donus: [
    ['Raise','Raise both legs together','Blood returns to the central circulation','Output and pressure may rise',
      'When both legs are raised, blood from the periphery quickly joins the central circulation. [[K7 s. 1299]] The rise in the diagram does not mean that the same size of change is expected in every patient; cardiac output and mean pressure may increase. [[K7 s. 1299]]'],
    ['Head down','Add head-down tilt to lithotomy','30–45° Trendelenburg','Lung volume falls further',
      'Independently of the circulatory effect of raising the legs, lithotomy reduces functional residual capacity. [[K7 s. 1299]] A steep head-down tilt accentuates this effect and increases the risk of atelectasis and hypoxia. [[K7 s. 1299]]'],
    ['Lower rapidly','Rapid lowering of the legs','Venous return and output fall','Measure blood pressure immediately',
      'Anaesthesia-induced vasodilatation may compound the effects of the sudden fall in venous return when the legs are lowered. [[K7 s. 1299–1300]] For this reason, the best time to check blood pressure is immediately after the legs are lowered. [[K7 s. 1300]]']
  ],
  rezeksiyon: [
    ['Monopolar','Monopolar electrical loop','Electrolyte-free irrigation','Hypotonic fluid may be absorbed',
      'The cutting current is applied to the loop of the resectoscope, and the surgeon removes the prostate tissue seen under irrigation. [[K7 s. 1301]] Because an electrolyte-containing solution would disperse the current, glycine or a sorbitol–mannitol mixture is often chosen in monopolar systems. [[K7 s. 1303]]'],
    ['Bipolar','Low-voltage bipolar system','Irrigation with isotonic saline','Risk of volume overload persists',
      'The ability to use saline in a bipolar system prevents the syndrome caused by hypotonic irrigation. [[K7 s. 1304]] Because cautery takes place together with cutting, the risk of clot retention after the procedure is reduced. [[K7 s. 1304]]']
  ],
  sendrom: [
    ['Water load','Excess fluid absorption','Correct hypoxaemia and hypoperfusion','Fluid restriction and IV furosemide',
      'Fluid overload and water intoxication can occur together. [[K7 s. 1302]] Clinical severity must be assessed early, because in most patients restricting fluid and removing the absorbed water with furosemide is enough, whereas severe neurological signs require additional treatment. [[K7 s. 1304]]'],
    ['Seizure or coma','Symptomatic hyponatraemia','Hypertonic saline (3% or 5%)','Amount and rate according to serum Na⁺',
      'Choose this branch if hyponatraemia causes seizures or coma. [[K7 s. 1304]] Adjust the volume and infusion rate of hypertonic saline according to the measured serum sodium concentration. [[K7 s. 1304]]'],
    ['Active seizure','Seizure activity','Midazolam 2–4 mg','Assess aspiration risk',
      'Midazolam can terminate seizure activity. [[K7 s. 1304]] Endotracheal intubation may also be considered to prevent aspiration in a patient who has not yet regained consciousness. [[K7 s. 1304]]']
  ],
  ayirim: [
    ['Poor fluid return','Poor return of irrigation fluid','Retropubic or lower abdominal pain','Extraperitoneal perforation?',
      'In an awake patient, nausea, sweating and lower abdominal pain together with poor return of irrigation fluid suggest leakage outside the bladder. [[K7 s. 1304]] Most perforations are extraperitoneal. [[K7 s. 1304]]'],
    ['Diffuse pain','Sudden hypo- or hypertension','Diffuse abdominal pain','Large perforation?',
      'In large extraperitoneal perforations and in most intraperitoneal perforations, the awake patient feels pain throughout the abdomen. [[K7 s. 1304]] Whatever the anaesthetic technique, vagal bradycardia accompanying the pressure change increases suspicion of perforation. [[K7 s. 1304–1305]]'],
    ['Diffuse bleeding','Uncontrolled bleeding','Use laboratory tests to identify the type of coagulopathy','DIC or primary fibrinolysis?',
      'Thromboplastins released by prostate tissue are associated with DIC. [[K7 s. 1305]] Primary fibrinolysis due to a fibrinolytic enzyme secreted in metastatic disease is a rare explanation that requires different treatment. [[K7 s. 1305]]']
  ],
  tas: [
    ['Acute episode','Stone up to 10 mm in diameter','Medical expulsive therapy','The stone is more likely to pass',
      'Clinicians who choose medical expulsive therapy in an acute urolithiasis episode can use an alpha blocker or nifedipine for stones up to 10 mm in diameter. [[K7 s. 1306]]'],
    ['Intrarenal stone','Stone of 4 mm–2 cm within the kidney','Assess for ESWL','Are the wave focus and exit route suitable?',
      'Even if the stone size is suitable, obstruction distal to the stone and untreated infection are obstacles to ESWL. [[K7 s. 1306]] It must be possible to position the patient so that the lung and bowel are kept away from the focus. [[K7 s. 1306]]'],
    ['Large or impacted','Large or impacted stone','Percutaneous or laparoscopic route','Nephrolithotomy',
      'Percutaneous and laparoscopic nephrolithotomy are used to remove a large or impacted stone. [[K7 s. 1306]] Direct removal with a flexible ureteroscope and intracorporeal lithotripsy are also among the interventions used in stone surgery. [[K7 s. 1306]]']
  ],
  akciger: [
    ['Dependent lung','More perfusion','Less ventilation','Atelectasis and shunt',
      'During controlled ventilation, the dependent lung receives more blood but less ventilation than the non-dependent lung. [[K7 s. 1311]] This distribution predisposes to atelectasis and to shunt-induced hypoxaemia. [[K7 s. 1311]]'],
    ['Non-dependent lung','More ventilation','Dead-space ventilation increases','Arterial–end-tidal CO₂ gap widens',
      'Most ventilation goes to the non-dependent lung. [[K7 s. 1311]] A widening gap between arterial and end-tidal carbon dioxide while the patient remains in this position reflects dead-space ventilation in this lung. [[K7 s. 1311]]']
  ],
  eswl: [
    ['Water bath','1000–2400 shocks','Relatively high intensity','Usually regional or general',
      'Although fewer shocks are delivered here, the intensity of each wave is relatively high. [[K7 s. 1308]] Most patients cannot tolerate this without general or regional anaesthesia. [[K7 s. 1308]]'],
    ['Skin contact','2000–3000 shocks','Lower intensity','Usually light sedation',
      'Newer devices in direct contact with the skin deliver more shocks at lower intensity. [[K7 s. 1308]] Monitored anaesthesia care with intravenous midazolam and fentanyl is usually sufficient. [[K7 s. 1309]]'],
    ['Rhythm','Detect the R wave on the ECG','Deliver the shock after 20 ms','Refractory period of the ventricle',
      'The reference for timing the shock is the R wave on the ECG. [[K7 s. 1308]] Delivery that coincides with the refractory period reduces the frequency of arrhythmia, but supraventricular arrhythmia can still be seen during monitoring. [[K7 s. 1308–1310]]']
  ]
};
const KL12A_RESIM = {
  litotomi: [
    [884,178,'Padded leg support','The skin contact points between the leg and the support should be padded. [[K7 s. 1297]] If a strap is used, it must not impede circulation. [[K7 s. 1297]]'],
    [748,135,'Lateral side of the knee','If the lateral aspect of the knee rests against the strap support, nerve compression can result in loss of foot dorsiflexion. [[K7 s. 1298]]'],
    [465,368,'Protected hand','With the arm at the side of the trunk, wrapping the hand and fingers completely in a pad reduces the risk of being trapped between moving table sections. [[K7 s. 1297–1298]]']
  ],
  bobrek: [
    [259,274,'Axillary roll','The roll is placed under the dependent upper chest wall and reduces the risk of brachial plexus injury. [[K7 s. 1310]]'],
    [714,230,'Pillow between the legs','A pillow is placed between the legs while the lower leg is held flexed and the upper leg extended. [[K7 s. 1310]]'],
    [429,250,'Kidney rest','When the support at the table joint is raised, the upper iliac crest rises and the surgical view improves. [[K7 s. 1310]] Inferior vena cava compression can reduce cardiac output. [[K7 s. 1311]]']
  ],
  litotriptor: [
    [480,472,'Electromagnet','In an electromagnetic device, the metal plate that generates the wave lies in front of the electromagnet. [[K7 s. 1307]]'],
    [521,419,'Metal plate','The vibration of this plate in front of the electromagnet produces the shock waves. [[K7 s. 1307]]'],
    [473,234,'Water-filled housing','In the modern lithotriptor, the generator is inside a water-filled housing, so the patient does not need to be placed in a bath. [[K7 s. 1307]]'],
    [229,88,'Plastic membrane','Conductive gel on this membrane provides contact between the water-filled head and the patient. [[K7 s. 1307]]'],
    [506,74,'Conductive gel','Water or, more often, conductive gel is used to transmit the wave from the generator to the patient. [[K7 s. 1306]]']
  ]
};
function kl12aSekil(ad, baslik, metin) {
  const dallar = KL12A_DALLAR[ad];
  const satirlar = dallar ? dallar.map(([etiket, ilk, ara, son, aciklama]) => [etiket, aciklama]) :
    KL12A_RESIM[ad].map(([, , etiket, aciklama]) => [etiket, aciklama]);
  const okuma = satirlar.map(([etiket, aciklama]) => `<li><b>${etiket}.</b> ${aciklama}</li>`).join('');
  return `<div class="viz"><h3>${baslik}</h3><div data-viz="kl12a_${ad}"></div><p class="viz-cap">${metin}</p><details><summary>Text equivalent of the figure</summary><ul>${okuma}</ul></details></div>`;
}
SAYFALAR['dersler/klinik/12a'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 12 · Lesson 12a', baslik:'Cystoscopy, lithotomy position, TURP syndrome and lithotripsy',
  lede:'When should you measure blood pressure as the patient is moved out of the lithotomy position? During prostate resection, which complication does confusion suggest, and which does abdominal pain suggest?',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${KL12A_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl12a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl12a-sistoskopi"><h2>How does the procedure change the choice of anaesthesia in cystoscopy?</h2>
<p class="intro">In the anaesthetic plan, whether the cystoscope is used only for inspection or for biopsy, cautery or stent manipulation matters as much as the patient’s age and sex. [[K7 s. 1297]]</p>
${kl12aSekil('secim','Choose the procedure, follow the anaesthetic plan','In operative cystoscopy, general or regional anaesthesia is required regardless of the patient’s anatomy. [[K7 s. 1297]]')}
<p>The range of urological procedures extends from day-case cystoscopy to radical cystectomy and nephrectomy for renal cell carcinoma with a vena cava thrombus. [[K7 s. 1296]] Patients of any age may be seen, but advanced age and coexisting diseases, including chronic kidney disease, are common. [[K7 s. 1296]] <a href="#/dersler/klinik/11c">Intraoperative management in renal dysfunction</a></p>
<p>Thanks to advances in preoperative preparation, perioperative care and rehabilitation, more patients with comorbidities can become candidates for transplantation, extensive tumour debulking or reconstruction. [[K7 s. 1297]]</p>
<ul><li><b>Which complaint or finding?</b> Haematuria, recurrent urinary infection, kidney stones and urinary tract obstruction are indications for cystoscopy. [[K7 s. 1297]]</li>
<li><b>What is done with the cystoscope?</b> A bladder biopsy can be taken, retrograde pyelography can be performed, or a bladder tumour can be resected transurethrally. [[K7 s. 1297]] Stone removal, laser lithotripsy, placement of a ureteric catheter or stent and repositioning of a stent are also common procedures. [[K7 s. 1297]]</li>
<li><b>Day-case procedure.</b> Most cystoscopies last 15–20 minutes and are performed as outpatient procedures. [[K7 s. 1300]] Techniques suitable for day-case procedures can be used, but general anaesthesia with a laryngeal mask is often chosen. [[K7 s. 1300]] General anaesthesia is usually required in children. [[K7 s. 1297]]</li>
<li><b>Neuraxial option.</b> Spinal and epidural block at the T10 sensory level provide good anaesthesia for all cystoscopic procedures. [[K7 s. 1295]] Spinal anaesthesia is often preferred because dense sensory block begins faster. [[K7 s. 1300]]</li></ul>
<p>Raising the legs into lithotomy immediately after hyperbaric spinal anaesthesia has not been shown to raise the block to a clinically significant degree or to increase the likelihood of severe hypotension. [[K7 s. 1300]]</p></section>

<section class="wrap blk ders-sec" id="kl12a-litotomi"><h2>Entering and leaving the lithotomy position</h2>
<p class="intro">After the supine position, lithotomy is the position most often used for urological and gynaecological procedures. [[K7 s. 1295]] How the legs are supported affects the risk of pressure injury, and how fast they are lowered affects the circulation. [[K7 s. 1297–1300]]</p>
${kl12aSekil('litotomi','Pressure points on the patient','Find the skin in contact with the support and the hand close to the moving part of the table. [[K7 s. 1297–1298]]')}
<p>Ideally, two people raise the legs at the same time and lower them at the same time. [[K7 s. 1297]] Ankle straps or special leg holders can be used. [[K7 s. 1297]] The book gives strap stirrups, Bier–Hoff and Allen supports as examples. [[K7 s. 1299]] Pad every point in contact with the skin and check that the straps do not impede circulation. [[K7 s. 1297]]</p>
<p>If the arms are at the sides, the fingers may be trapped between the middle and lower sections of the table when the lower section is raised or lowered. [[K7 s. 1297–1298]] For this reason, many clinicians enclose the whole hand and fingers in a protective pad. [[K7 s. 1298]] Inadequate positioning and padding can lead to pressure sores, nerve damage or compartment syndrome. [[K7 s. 1295]]</p>
<h3>Match the nerve injury with the contact site</h3>
<ul><li><b>Lateral side of the knee.</b> If the knee rests against the strap support, the common peroneal nerve may be injured and foot dorsiflexion may be lost. [[K7 s. 1298]]</li>
<li><b>Medial side of the leg.</b> If pressure from a support on the medial side affects the saphenous nerve, numbness may develop on the medial side of the calf. [[K7 s. 1298]]</li>
<li><b>Excessive flexion at the hip.</b> Bringing the thigh too close to the groin may injure the obturator nerve and, more rarely, the femoral nerve. [[K7 s. 1298]] Excessive flexion can also stretch the sciatic nerve. [[K7 s. 1298]]</li>
<li><b>Plexuses.</b> Nerve injuries directly attributable to lithotomy most often involve the lumbosacral plexus. [[K7 s. 1298]] Faulty positioning of the upper limb, for example hyperextension at the axilla, can injure the brachial plexus. [[K7 s. 1298]]</li></ul>
<p class="note plain"><b>Atlas note.</b> The book calls this nerve “tibial (common peroneal)”. [[K7 s. 1298]] Loss of dorsiflexion from pressure on the lateral side of the knee is a common peroneal nerve injury, not a tibial nerve injury.</p>
<p>Record any pre-existing neuropathy in the preoperative history and examination. [[K7 s. 1298]] A new nerve injury may be found after surgery despite appropriate support and padding. [[K7 s. 1298]] When lithotomy is prolonged, the likelihood of lower limb nerve injury increases, and compartment syndrome with rhabdomyolysis has been reported. [[K7 s. 1298]]</p>
${kl12aSekil('donus','Leg movement and circulation','Venous return changes in opposite directions when the legs are raised and when they are lowered rapidly. [[K7 s. 1299]]')}
<p>Raising the legs causes blood to return rapidly to the central circulation, and mean arterial pressure and cardiac output may rise. [[K7 s. 1299]] If the patient is moved rapidly out of lithotomy or Trendelenburg, venous return and output may suddenly fall. [[K7 s. 1299]] Because the vasodilatation caused by general or regional anaesthesia can worsen the hypotension, measure blood pressure as soon as the legs are lowered. [[K7 s. 1299–1300]]</p>
<p>In lithotomy, functional residual capacity decreases and the tendency to atelectasis and hypoxia increases. [[K7 s. 1299]] If the commonly used steep Trendelenburg tilt (30–45°) is added, this effect becomes stronger. [[K7 s. 1299]] In both positions, monitor oxygen saturation closely in older patients, patients with obesity or those with limited respiratory reserve. [[K7 s. 1300]] <a href="#/dersler/fizyoloji/12">Static lung volumes</a></p></section>

<section class="wrap blk ders-sec" id="kl12a-turp"><h2>Preparing for transurethral resection of the prostate</h2>
<p class="intro">Benign prostatic hyperplasia (BPH) often obstructs the bladder outlet in men over 60 years of age. [[K7 s. 1300]] Most patients are treated with medication, but some require transurethral resection of the prostate (TURP). [[K7 s. 1300]]</p>
<table class="tbl"><thead><tr><th>Technique</th><th>Irrigation fluid</th><th>Persisting risk</th></tr></thead><tbody><tr><td>Monopolar</td><td>Electrolyte-free: 1.5% glycine (230 mOsm/L) or 2.7% sorbitol + 0.54% mannitol (195 mOsm/L) [[K7 s. 1303]]</td><td>Absorption of hypotonic fluid [[K7 s. 1303]]</td></tr><tr><td>Bipolar</td><td>Isotonic saline [[K7 s. 1304]]</td><td>Volume overload [[K7 s. 1304]]</td></tr></tbody></table>
${kl12aSekil('rezeksiyon','Compare the resection techniques','In monopolar and bipolar resection, the way the current is applied determines the irrigation fluid that can be used. [[K7 s. 1301–1304]]')}
<ul><li><b>Indications.</b> Outlet obstruction due to BPH, bladder stones, recurrent urinary retention, urinary tract infection and haematuria are among the reasons for TURP. [[K7 s. 1300]] In patients with prostate cancer who are unsuitable for radical prostatectomy, TURP may also be performed to improve urinary flow. [[K7 s. 1300–1301]]</li>
<li><b>Blood preparation.</b> For most patients, a blood group and antibody screen is sufficient. [[K7 s. 1301]] In anaemic patients, or if extensive resection of a large prostate is planned, cross-matched blood should be available, because prostatic bleeding can be difficult to stop through the cystoscope. [[K7 s. 1301]]</li>
<li><b>Anaesthesia.</b> Spinal or epidural block reaching the T10 sensory level, and general anaesthesia, provide good surgical conditions. [[K7 s. 1305]] Regional anaesthesia may reduce postoperative venous thrombosis and is less likely to mask symptoms of TURP syndrome or bladder perforation. [[K7 s. 1296]]</li>
<li><b>Outcomes.</b> Studies have not shown a difference between regional and general anaesthesia in blood loss, postoperative cognitive function or mortality. [[K7 s. 1305]] Despite advanced age and significant comorbidities, both perioperative mortality and medical morbidity are below 1%. [[K7 s. 1301]] The main medical complications are myocardial infarction, pulmonary oedema and renal failure. [[K7 s. 1301]]</li></ul>
<p>In the classic technique, a cutting current is applied to a monopolar loop passed through a special cystoscope called a resectoscope. [[K7 s. 1301]] The prostate tissue is resected under direct vision with continuous irrigation. [[K7 s. 1301]] The bipolar system cauterises the tissue at the same time as it cuts and reduces the risk of clot retention. [[K7 s. 1304]]</p>
<p>In addition to bipolar TURP, laser or radiofrequency ablation, photodynamic therapy, thermal therapy and cryotherapy are also used in the treatment of BPH. [[K7 s. 1304]] With changes in technique, the incidence and severity of TURP syndrome have fallen markedly. [[K7 s. 1304]]</p></section>

<section class="wrap blk ders-sec" id="kl12a-sendrom"><h2>From irrigation fluid to TURP syndrome</h2>
<p class="intro">When resection opens the extensive venous sinus network of the prostate, irrigation fluid can enter the circulation. [[K7 s. 1302]] Absorption of about 2 L or more leads to TURP syndrome, which presents with volume overload, water intoxication and sometimes solute toxicity. [[K7 s. 1302]]</p>
${kl12aSekil('sendrom','Select the treatment pathway that matches the clinical finding','Early diagnosis, removal of the absorbed water and treatment of hypoxaemia and hypoperfusion are the basis of the approach. [[K7 s. 1304]] Symptoms of hyponatraemia usually begin when serum Na⁺ falls below 120 mEq/L, and acute haemolysis may be seen below 100 mEq/L. [[K7 s. 1303]]')}
<p>In transurethral resection of the prostate, now performed less often, the incidence of the syndrome is below 1%. [[K7 s. 1302]] It is most often associated with extensive prostate resection and large irrigation volumes. [[K7 s. 1302]] It has also been reported, much more rarely, after cystoscopy, arthroscopy, transurethral resection of a bladder tumour and transcervical resection of the endometrium. [[K7 s. 1302]]</p>
<p>Absorption depends both on the duration of resection and on the irrigation pressure. [[K7 s. 1296]] The higher the bottle or bag is raised, the higher the pressure and the faster the fluid is absorbed. [[K7 s. 1303]] In a patient with limited cardiac reserve, large volumes can lead to pulmonary oedema particularly easily. [[K7 s. 1303]]</p>
<h3>Choosing the irrigation fluid</h3>
<div class="kl12a-grid"><div class="card"><h4>Monopolar resection</h4><p>Because electrolytes disperse the electrocautery current, electrolyte-containing fluids are not used with this technique. [[K7 s. 1303]] Commonly used mildly hypotonic options are 1.5% glycine (230 mOsm/L) or a mixture of 2.7% sorbitol with 0.54% mannitol (195 mOsm/L). [[K7 s. 1303]]</p>
<p>Less common options are 3.3% sorbitol, 3% mannitol, 2.5–4% dextrose and 1% urea. [[K7 s. 1303]] All of these solutions are hypotonic and can lead to the absorption of significant amounts of water. [[K7 s. 1303]]</p></div>
<div class="card"><h4>Water and isotonic saline</h4><p>Because water is hypotonic, it lyses red cells and improves vision, but if a significant amount is absorbed it can cause acute water intoxication. [[K7 s. 1303]] Irrigation with water is generally limited to transurethral resection of bladder tumours. [[K7 s. 1303]]</p>
<p>Low-voltage bipolar TURP can be performed with isotonic saline. [[K7 s. 1304]] This prevents the effects specific to hypotonic fluid in classic TURP syndrome, but the risk of volume overload in the circulation persists. [[K7 s. 1304]]</p></div></div>
<h3>Which finding suggests which mechanism?</h3>
<ul><li><b>Volume increase.</b> Congestive heart failure, pulmonary oedema and hypotension may accompany circulatory overload. [[K7 s. 1302]]</li>
<li><b>Water excess.</b> Acute hyponatraemia and hypo-osmolality can lead to severe neurological signs. [[K7 s. 1303]] Symptoms of hyponatraemia generally appear when serum sodium falls below 120 mEq/L. [[K7 s. 1303]] With marked plasma hypotonicity, acute intravascular haemolysis may also develop when sodium is below 100 mEq/L. [[K7 s. 1303]]</li>
<li><b>Glycine.</b> Marked hyperglycinaemia can contribute to circulatory depression and central nervous system toxicity. [[K7 s. 1303]] Glycine has been suspected in rare cases of reported transient blindness. [[K7 s. 1303]] Hyperammonaemia, probably due to the breakdown of glycine, has been found in a few patients with severe neurological toxicity. [[K7 s. 1303]]</li>
<li><b>Other solutes.</b> Sorbitol is associated with hyperglycaemia and mannitol with expansion of the intravascular volume. [[K7 s. 1303]]</li></ul>
<p>Headache, restlessness, confusion, cyanosis, dyspnoea, arrhythmia, hypotension and seizures may be seen alone or together. [[K7 s. 1302]] Symptoms may begin during or after surgery, and the picture can rapidly become fatal. [[K7 s. 1302]] Under general anaesthesia, acute hyponatraemia can delay or prevent emergence. [[K7 s. 1305]]</p>
<h3>Choose the treatment according to the severity of the finding</h3>
<ol><li>While treating hypoxaemia and hypoperfusion, remove the absorbed water. [[K7 s. 1304]] In most patients, fluid restriction and intravenous furosemide are sufficient. [[K7 s. 1304]]</li>
<li>If hyponatraemia has led to seizure or coma, hypertonic saline is given. [[K7 s. 1304]] Determine the amount and rate of 3% or 5% saline according to the patient’s serum sodium, so as to bring the sodium to a safe level. [[K7 s. 1304]]</li>
<li>A small dose of midazolam (2–4 mg) can be used to stop the seizure. [[K7 s. 1304]] Endotracheal intubation may be considered to prevent aspiration until consciousness returns to normal. [[K7 s. 1304]]</li></ol></section>

<section class="wrap blk ders-sec" id="kl12a-komplikasyon"><h2>Fluid return, bleeding and change in consciousness during TURP</h2>
<p class="intro">Assessing the mental state of an awake or moderately sedated patient is the best way of monitoring for the early signs of TURP syndrome and bladder perforation. [[K7 s. 1305–1306]]</p>
${kl12aSekil('ayirim','Which clue stands out during the operation?','The return of irrigation fluid, the site of abdominal pain and changes in blood pressure help identify bladder perforation. [[K7 s. 1304–1305]]')}
<div class="kl12a-grid"><div class="card"><h3>Common surgical complications</h3><p>Clot retention, inability to pass urine, uncontrolled acute haematuria requiring surgical revision, urinary infection and chronic haematuria are the most frequent. [[K7 s. 1301]]</p></div>
<div class="card"><h3>Less common complications</h3><p>TURP syndrome, bladder perforation, hypothermia, sepsis and disseminated intravascular coagulation (DIC) belong to this group. [[K7 s. 1301–1302]]</p></div></div>
<ul><li><b>Perforation.</b> Its frequency during TURP is below 1%, and it may develop when the resectoscope passes through the bladder wall or when the bladder is overdistended by irrigation. [[K7 s. 1304]] Most are extraperitoneal, and poor return of irrigation fluid may be the first clue. [[K7 s. 1304]] The awake patient reports nausea, sweating and pain behind the pubis or in the lower abdomen. [[K7 s. 1304]]</li>
<li><b>Diffuse abdominal pain.</b> With a large extraperitoneal perforation and most intraperitoneal perforations, the awake patient’s pain is diffuse and the pressure suddenly rises or falls. [[K7 s. 1304]] Suspect perforation with sudden hypotension or hypertension, especially when acute vagal bradycardia accompanies it, whatever the anaesthetic technique. [[K7 s. 1304–1305]]</li>
<li><b>Blood loss.</b> Irrigation makes blood loss difficult to measure, so clinical signs of hypovolaemia are watched for. [[K7 s. 1306]] The loss averages about 3–5 mL for each minute of resection, is generally 200–300 mL in total and is rarely life-threatening. [[K7 s. 1306]] Very few patients need intraoperative transfusion. [[K7 s. 1306]] A transient postoperative fall in haematocrit may reflect haemodilution caused by absorbed irrigation fluid. [[K7 s. 1306]]</li>
<li><b>Coagulopathy.</b> Coagulopathy is suspected with diffuse, uncontrolled bleeding, but its type must be determined with laboratory tests. [[K7 s. 1305]] Release of thromboplastin from prostate tissue can trigger DIC. [[K7 s. 1305]] In addition to replacement of clotting factors and platelets, heparin may be needed and haematology consultation should be considered. [[K7 s. 1305]]</li>
<li><b>Primary fibrinolysis.</b> In metastatic prostate cancer, secretion of a fibrinolytic enzyme from the tumour rarely causes coagulopathy due to primary fibrinolysis. [[K7 s. 1305]] In this case ε-aminocaproic acid or tranexamic acid is used. [[K7 s. 1305]]</li>
<li><b>Heat loss.</b> Large volumes of irrigation fluid at room temperature are an important source of heat loss. [[K7 s. 1304]] To prevent hypothermia, warm the solution to body temperature before use. [[K7 s. 1304]] After surgery, shivering due to hypothermia can dislodge clots and increase bleeding. [[K7 s. 1304]]</li>
<li><b>Bacteraemia.</b> The prostate is often colonised with bacteria and may harbour chronic infection. [[K7 s. 1305]] When extensive resection opens the venous sinuses, microorganisms can enter the circulation, so bacteraemia is commonly associated with transurethral procedures. [[K7 s. 1305]] Prophylactic antibiotics are usually given before TURP, most often gentamicin, levofloxacin or cefazolin. [[K7 s. 1305]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl12a-tas"><h2>Stone treatment and the focus of the shock wave</h2>
<p class="intro">In stone treatment, open surgery has largely been replaced by less invasive or non-invasive methods. [[K7 s. 1306]] In extracorporeal shock wave lithotripsy (ESWL), repeated high-energy sound waves are focused on the stone. [[K7 s. 1306]]</p>
${kl12aSekil('litotriptor','Electromagnetic lithotriptor head without a bath','Follow the metal plate, water, membrane and contact gel from inside the generator towards the patient. [[K7 s. 1307]]')}
${kl12aSekil('tas','Match the stone size with the clinical situation','Treatment options vary with the location and size of the stone and whether it is impacted. [[K7 s. 1306]]')}
<ul><li><b>First options.</b> Stone removal with a flexible ureteroscope, stent placement, intracorporeal laser or electrohydraulic lithotripsy and medical expulsive therapy are the first-line options. [[K7 s. 1306]]</li>
<li><b>Acute stone episode.</b> Many clinicians choose medical treatment that helps the stone pass spontaneously. [[K7 s. 1306]] For stones up to 10 mm in diameter, the alpha blockers tamsulosin, doxazosin or terazosin, or the calcium channel blocker nifedipine, increase the likelihood of passage. [[K7 s. 1306]]</li>
<li><b>Renal stone suitable for targeting.</b> ESWL is applied mainly to stones between 4 mm and 2 cm within the kidney, and a ureteric stent is often placed beforehand. [[K7 s. 1306]] For larger or impacted stones, percutaneous or laparoscopic nephrolithotomy is used. [[K7 s. 1306]]</li>
<li><b>Contraindications.</b> ESWL is contraindicated if the patient cannot be positioned so that the lung and bowel are kept away from the focus of the wave. [[K7 s. 1306]] Urinary obstruction distal to the stone, untreated infection, bleeding diathesis and pregnancy are also contraindications. [[K7 s. 1306]] An aortic aneurysm or orthopaedic prosthesis in close proximity is a relative contraindication. [[K7 s. 1306]]</li></ul>
<p>Water or, more often, conductive gel forms the link between the generator and the patient. [[K7 s. 1306]] The difference in acoustic impedance between tissue and stone creates shearing and tearing forces. [[K7 s. 1306]] The stone is thus broken into small fragments that can pass through the urinary tract. [[K7 s. 1306]]</p>
<p>In older electrohydraulic devices the patient is placed in a heated water bath and the bath water transmits the wave to the patient. [[K7 s. 1306–1307]] In modern devices the generator is in a water-filled housing, and gel on a plastic membrane provides contact with the skin. [[K7 s. 1307]] In an electromagnetic device, the wave is produced by vibration of the metal plate in front of the electromagnet, and in a piezoelectric device by ceramic crystals changing size when current is applied. [[K7 s. 1307]]</p></section>

<section class="wrap blk ders-sec" id="kl12a-eswl"><h2>Rhythm, respiration and anaesthesia during ESWL</h2>
<p class="intro">The anaesthetic principles of cystoscopy apply to ureteroscopy, stone manipulation and laser lithotripsy. [[K7 s. 1308]] In ESWL, the timing of the wave relative to the cardiac cycle and, particularly with older devices, immersion in water are considered separately. [[K7 s. 1308]]</p>
${kl12aSekil('eswl','Choose the device and the monitoring problem','Wave energy influences the anaesthetic requirement, and synchronisation to the R wave influences the likelihood of arrhythmia. [[K7 s. 1308]] Pain arises from the energy the shock waves lose as they enter through the skin and is proportional to intensity; the water bath is at 36–37 °C. [[K7 s. 1308]]')}
<ul><li><b>Rhythm history.</b> Patients with a previous arrhythmia, a pacemaker or an implantable cardioverter-defibrillator (ICD) may be at higher risk of arrhythmia during ESWL. [[K7 s. 1308]] Shock waves can damage the internal components of an implanted device. [[K7 s. 1296]] Discuss with the manufacturer which option, such as reprogramming or application of a magnet, is appropriate. [[K7 s. 1308]]</li>
<li><b>R wave.</b> Synchronising the shocks with the R wave on the ECG reduces the frequency of arrhythmia. [[K7 s. 1308]] The shock is usually delivered 20 ms after the R wave so that it coincides with the refractory period of the ventricle. [[K7 s. 1308]] Studies suggest that unsynchronised delivery may also be safe in people without heart disease. [[K7 s. 1308]] Supraventricular arrhythmia can develop even when synchronisation is used. [[K7 s. 1309–1310]]</li>
<li><b>Entering the water.</b> On immersion in a bath at 36–37 °C, the initial vasodilatation may cause transient hypotension. [[K7 s. 1308]] Then the hydrostatic pressure the water exerts on the legs and abdomen directs venous blood centrally and arterial pressure rises. [[K7 s. 1308]] Systemic vascular resistance increases and cardiac output may fall. [[K7 s. 1308]] The increase in intrathoracic blood volume lowers functional residual capacity and predisposes some patients to hypoxaemia. [[K7 s. 1308]]</li></ul>
<h3>Energy, pain and movement</h3>
<p>As the wave passes through the skin, a small part of its energy is dissipated there. [[K7 s. 1308]] The pain is therefore located in the skin and its severity is proportional to wave intensity. [[K7 s. 1308]] Most patients cannot tolerate the 1000–2400 relatively high-intensity shocks of older water-bath devices without regional or general anaesthesia. [[K7 s. 1308]]</p>
<p>Newer devices in direct contact with the skin deliver 2000–3000 low-intensity shocks, and light sedation is usually sufficient. [[K7 s. 1308]] In modern low-energy lithotripsy, monitored anaesthesia care with intravenous midazolam and fentanyl is usually adequate, and deeper sedation can also be used. [[K7 s. 1309]]</p>
<div class="kl12a-grid"><div class="card"><h4>Regional anaesthesia and sedation</h4>
<p>Continuous epidural anaesthesia is often used with older bath devices. [[K7 s. 1309]] Renal innervation comes from T10–L2, and a T6 sensory level provides adequate anaesthesia for ESWL. [[K7 s. 1309]] When placing an epidural catheter, use saline for loss of resistance, because epidural air can scatter the wave and may contribute to neural tissue damage. [[K7 s. 1309]]</p>
<p>Do not secure the catheter with foam tape, because foam tape in the path of the shock disperses the energy. [[K7 s. 1309]] Spinal block may also be suitable, but epidural anaesthesia is usually preferred because the sensory level is harder to control with spinal anaesthesia and the duration of the procedure is uncertain. [[K7 s. 1309]]</p>
<p>With regional anaesthesia or sedation, excessive diaphragmatic movement can move the stone out of focus and prolong the procedure. [[K7 s. 1309]] If the shocks are delivered in relation to the ECG, bradycardia also prolongs the duration, and glycopyrronium may be given to speed up the procedure. [[K7 s. 1309]]</p></div>
<div class="card"><h4>Endotracheal general anaesthesia</h4>
<p>In a bath device, general anaesthesia with intubation allows control of diaphragmatic movement. [[K7 s. 1309]] A muscle relaxant is preferred together with light general anaesthesia, so that the patient stays motionless and diaphragmatic movement is controlled. [[K7 s. 1309]]</p>
<p>Moving the supine anaesthetised patient into the chair, raising the chair and lowering it into the water up to shoulder depth, and finally carrying out the same steps in reverse, carry risk. [[K7 s. 1309]]</p></div></div>
<h3>Monitoring and fluids</h3>
<p>Standard anaesthetic monitoring is applied in conscious sedation, deep sedation and general anaesthesia. [[K7 s. 1309]] In a water bath, secure the ECG electrodes firmly with a waterproof dressing. [[K7 s. 1310]] Monitor the temperature of the patient and the bath to prevent both hypothermia and hyperthermia. [[K7 s. 1310]]</p>
<p>Intravenous fluid therapy is usually liberal. [[K7 s. 1310]] After the initial crystalloid bolus, an additional 1000–2000 mL and low-dose furosemide are often given to maintain urine flow and to flush out stone fragments and clots. [[K7 s. 1310]] A more conservative fluid approach is needed in patients with limited cardiac reserve. [[K7 s. 1310]]</p></section>

<section class="wrap blk ders-sec" id="kl12a-bobrek"><h2>Surgery for non-malignant conditions of the kidney and upper ureter</h2>
<p class="intro">The lateral flexion position with a kidney rest is often used in open surgery for stones of the upper ureter or renal pelvis and in open nephrectomy for non-malignant reasons. [[K7 s. 1310]]</p>
${kl12aSekil('bobrek','Find the position of the supports in lateral flexion','The lower leg is flexed, the upper leg is extended, and there is a pillow between the two legs. [[K7 s. 1310]]')}
<p>Laparoscopy is increasingly used in partial or total nephrectomy, living donor nephrectomy, stone removal (lithotomy) and pyeloplasty. [[K7 s. 1310]] Its advantages are reduced perioperative pain, shorter hospital stay and relatively rapid return to function. [[K7 s. 1310]] Transperitoneal and retroperitoneal approaches can be used. [[K7 s. 1310]]</p>
<p>In the hand-assisted technique, the surgeon places a hand through an additional large incision to feel the tissue and facilitate dissection. [[K7 s. 1310]] Anaesthetic management is similar to that in other laparoscopic procedures. [[K7 s. 1310]]</p>
${kl12aSekil('akciger','In open surgery, which lung receives more blood?','In lateral flexion, controlled ventilation causes blood flow and air to be distributed differently between the two lungs. [[K7 s. 1310–1311]]')}
<ol><li><b>Positioning.</b> In the full lateral position, flex the lower leg, extend the upper one and pad between them. [[K7 s. 1310]] Placing the axillary roll under the dependent upper chest wall reduces the risk of brachial plexus injury. [[K7 s. 1310]]</li>
<li><b>Surgical view.</b> Adjust the table so that the distance between the iliac crest and the costal margin on the operative side is greatest. [[K7 s. 1310]] When the kidney rest in the flexion break of the table is raised, the upper iliac crest rises higher and the surgical field opens. [[K7 s. 1310]]</li>
<li><b>Lungs.</b> The functional residual capacity of the dependent lung decreases, and in the non-dependent lung it may increase. [[K7 s. 1310]] In controlled ventilation, blood flow is greater to the dependent lung and ventilation to the non-dependent lung. [[K7 s. 1310–1311]] Atelectasis and hypoxaemia due to shunt may develop in the dependent lung. [[K7 s. 1311]] A progressively widening gap between arterial and end-tidal carbon dioxide also indicates that dead-space ventilation is increasing in the non-dependent lung. [[K7 s. 1311]] <a href="#/dersler/fizyoloji/15">Ventilation–perfusion relationships</a></li>
<li><b>Circulation.</b> When the kidney rest is raised, the inferior vena cava may be compressed and in some patients cardiac output may fall markedly. [[K7 s. 1311]] Venous pooling in the legs strengthens the effect of anaesthesia-induced vasodilatation. [[K7 s. 1311]]</li>
<li><b>Access and airway.</b> Because blood loss may be large and vascular access will be limited after positioning, at least one large-bore intravenous catheter is recommended at the start. [[K7 s. 1311]] An arterial catheter is also usually used. [[K7 s. 1311]] The endotracheal tube may move during repositioning, so reconfirm its position in the final position before skin preparation and draping. [[K7 s. 1311]] If the pleural cavity is entered during surgery, pneumothorax may develop. [[K7 s. 1311]]</li></ol>
<aside class="note plain"><b>Moving on to other urological procedures.</b> Patients who have received bleomycin before retroperitoneal lymph node dissection are at increased risk of postoperative respiratory failure. [[K7 s. 1296]] They may be particularly sensitive to oxygen toxicity, fluid overload and postoperative acute respiratory distress syndrome. [[K7 s. 1296]]</aside>
<p>Before kidney transplantation, serum potassium should be below 5.5 mEq/L and any existing coagulopathy should be corrected. [[K7 s. 1296]] Hyperkalaemia has been reported on release of the clamp after arterial anastomosis, particularly in children and patients of small stature, and the potassium in the preservation solution has been implicated as a possible cause. [[K7 s. 1296]] <a href="#/dersler/klinik/12b">Continuation of the chapter · Urological malignancies and kidney transplantation</a></p></section>

<section class="wrap blk ders-sec" id="kl12a-p1"><h2>Part I · Multiple true–false</h2>
<div class="viz"><div data-viz="mtf" data-q="kl12a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl12a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl12a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl12a-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>During monopolar TURP, an awake patient develops restlessness, confusion and dyspnoea. [[K7 s. 1301–1302]] Which mechanism do you suspect? Which additional findings point you towards bladder perforation? How does your approach change if the patient has a seizure?</p></div>
<h3>Answer framework</h3><ol class="iskelet">
<li>Link the absorption of hypotonic irrigation fluid through the opened prostatic sinuses with circulatory overload and an acute fall in sodium. [[K7 s. 1302–1303]] If glycine was used, solute toxicity may also contribute to the picture. [[K7 s. 1303]]</li>
<li>Assess the state of consciousness, the irrigation return and the site of pain. [[K7 s. 1304–1306]] Vagal bradycardia with a sudden pressure change increases the suspicion of perforation. [[K7 s. 1304–1305]]</li>
<li>Treat hypoxaemia and hypoperfusion, and reduce the water load with fluid restriction and intravenous furosemide. [[K7 s. 1304]] In hyponatraemia with seizure or coma, give hypertonic saline according to the serum sodium. [[K7 s. 1304]]</li>
<li>Midazolam 2–4 mg can be used for the seizure, and intubation may be considered to protect against aspiration until the patient regains consciousness. [[K7 s. 1304]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Starting from the irrigation bag, draw the relationship between pressure, passage into the venous sinuses and fluid load. [[K7 s. 1302–1303]] Explain which branch remains open when isotonic saline is chosen in the bipolar system. [[K7 s. 1304]]</div>
<div class="note plain"><b>Further questions.</b> Why may emergence from general anaesthesia be delayed? [[K7 s. 1305]] In what situation does a low haematocrit make blood loss seem greater than it is? [[K7 s. 1306]] Why do you use the R wave as the reference for ESWL? [[K7 s. 1308]]</div></section>
<section class="wrap blk ders-sec" id="kl12a-ozet"><h2>Summary</h2><ul class="ozet">
<li>In lithotomy, pad the supports and move the legs together. [[K7 s. 1297]] Measure blood pressure immediately after lowering the legs. [[K7 s. 1300]]</li>
<li>During TURP, new confusion suggests fluid absorption, and abdominal pain with reduced irrigation return suggests perforation. [[K7 s. 1302–1304]]</li>
<li>In ESWL, assess any implanted cardiac device beforehand and monitor the rhythm even when synchronisation to the R wave is used. [[K7 s. 1308–1310]]</li>
<li>In lateral flexion, secure vascular access at the outset and recheck the endotracheal tube in the final position. [[K7 s. 1311]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="12a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/11c">← Intraoperative management in renal failure and mild-to-moderate renal impairment</a><a href="#/dersler/klinik/12b">Next: Urological malignancy surgery (robotic prostatectomy, nephrectomy) and kidney transplantation →</a></nav></section>`
};
