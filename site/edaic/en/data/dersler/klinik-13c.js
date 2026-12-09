VERI.sorular = VERI.sorular || {};
VERI.sorular['kl13c-1'] = {
  no: 1, kok: 'Preparation for resection', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 1389–1390]]',
  onermeler: [
    { t: 'Central venous pressure alone accurately indicates circulating volume.', d: false, n: 'Central venous pressure does not reliably indicate volume status. [[K7 s. 1389]]' },
    { t: 'In a patient with oesophageal varices, an oesophageal Doppler probe is placed with care.', d: true, n: 'The same care is needed for a transoesophageal echocardiography probe. [[K7 s. 1389]]' },
    { t: 'Hypotensive anaesthesia preserves liver function during resection.', d: false, n: 'Hypotensive anaesthesia is avoided because it may impair liver function. [[K7 s. 1389]]' },
    { t: 'Spillage of hydatid cyst contents can cause anaphylaxis.', d: true, n: 'When the cyst is opened, Echinococcus antigens may be released. [[K7 s. 1390]]' },
    { t: 'Perioperative coagulopathy facilitates the use of epidural analgesia.', d: false, n: 'Coagulopathy may limit the option of epidural analgesia. [[K7 s. 1390]]' }
  ]
};
VERI.sorular['kl13c-2'] = {
  no: 2, kok: 'Clamping and reperfusion', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 1394–1395]] [[K7 s. 1400–1401]]',
  onermeler: [
    { t: 'In a recipient with few varices, venous return can fall markedly when the vena cava is clamped.', d: true, n: 'Partial or complete occlusion of the cava can cause low flow in this recipient. [[K7 s. 1394]]' },
    { t: 'The anhepatic phase begins with portal reperfusion.', d: false, n: 'The anhepatic phase begins when blood inflow to the liver is cut off and ends with reperfusion. [[K7 s. 1394]]' },
    { t: 'The citrate load during the anhepatic phase may contribute to myocardial depression.', d: true, n: 'Citrate that cannot be metabolised causes hypocalcaemia and, as a result, myocardial depression. [[K7 s. 1400]]' },
    { t: 'At reperfusion, bradyarrhythmias are more common than tachyarrhythmias.', d: true, n: 'Both arrhythmias can occur with a sudden rise in blood volume, acidosis and hyperkalaemia; bradyarrhythmias are more common. [[K7 s. 1401]]' },
    { t: 'Tranexamic acid should be given prophylactically in transplantation.', d: false, n: 'In transplantation, the book considers antifibrinolytic treatment when hyperfibrinolysis is detected and does not recommend prophylactic use. [[K7 s. 1401]]' }
  ]
};
VERI.sorular['kl13c-3'] = {
  no: 3, kok: 'Monitoring of donor and recipient', kagit: 'Paper B · Clinical anaesthesia', kaynak: '[[K7 s. 1393]] [[K7 s. 1395–1396]] [[K7 s. 1402]]',
  onermeler: [
    { t: 'When the head is raised, the arterial transducer is zeroed at heart level to assess cerebral perfusion.', d: false, n: 'For this purpose the zero reference is the level of the external auditory meatus. [[K7 s. 1393]]' },
    { t: 'Brachial plexus injury has been reported in living donors.', d: true, n: 'Retraction of the rib cage may contribute to this increased risk. [[K7 s. 1396]]' },
    { t: 'Serum lactate can be used to monitor the graft.', d: true, n: 'Lactate is monitored together with PT, bilirubin and aminotransferases. [[K7 s. 1402]]' },
    { t: 'Renal vein pressure may rise while the vena cava is clamped.', d: true, n: 'A rise in renal vein pressure can impair renal perfusion. [[K7 s. 1402]]' },
    { t: 'A bile leak after transplantation may require repeat surgery.', d: true, n: 'Bile leak, bleeding and vessel thrombosis are among the reasons for re-exploration. [[K7 s. 1395]]' }
  ]
};

const KL13C_OKUMA = {
  denge: [
    'Keeping venous pressure low during dissection reduces engorgement of the liver with blood and surgical bleeding. [[K7 s. 1389]]',
    'The circulating volume must be sufficient to perfuse the liver. [[K7 s. 1389]] Arterial waveform analysis, the pleth variability index (PVI), oesophageal Doppler or transoesophageal echocardiography (TEE) can guide fluid therapy. [[K7 s. 1389]]',
    'When fibrinolysis is shown on viscoelastic testing, ε-aminocaproic acid or tranexamic acid can reduce intraoperative blood loss. [[K7 s. 1389–1390]]'
  ],
  meld: [
    'In the text of the book, the three-month mortality risk of a candidate with a MELD score of 20 who is not transplanted is given as 20%. [[K7 s. 1392]]',
    'For a candidate with a MELD score of 40, the predicted mortality risk in the same period rises to 71%. [[K7 s. 1392]]'
  ],
  adaylik: [
    'In children, biliary atresia and inherited metabolic diseases are among the transplant indications. [[K7 s. 1391]] Biliary atresia is the most common indication for transplantation in children, and Wilson\'s disease is an example of an inborn error of metabolism. [[K7 s. 1397]]',
    'In adults, primary hepatocellular malignancy may be among the transplant indications. [[K7 s. 1391]] In the book\'s classification, a tumour that is extrahepatic or metastatic falls into the absolute contraindication group. [[K7 s. 1391]]',
    'When assessing heart disease, note the two separate statements in the K7 table. [[K7 s. 1391]] The book lists advanced heart disease among the absolute contraindications and severe cardiomyopathy among the relative contraindications. [[K7 s. 1391]]',
    'HIV infection with a high viral load is a relative contraindication in the K7 table. [[K7 s. 1391]] Active sepsis appears in the same table as an absolute contraindication. [[K7 s. 1391]]'
  ],
  erisim: [
    'To prepare for blood loss in a recipient whose vena cava will be clamped, multiple large-bore lines are placed in veins above the diaphragm. [[K7 s. 1399]]',
    'The antecubital vein at the front of the elbow is an entry site for the special large-bore catheter that can be used for rapid replacement during transplantation. [[K7 s. 1399]]',
    'The book gives an 8.5 F catheter as an example for the antecubital vein and also recommends multiple intravenous lines of 14 G or larger. [[K7 s. 1399]]',
    'The large-bore catheter can be used with a rapid infusion device; warming the fluids and warming the patient with forced air are intended to reduce the risk of hypothermia. [[K7 s. 1399]] Because blood loss is not specific to dissection, this access is important in every phase of transplantation. [[K7 s. 1399]]'
  ],
  bas: [
    'With the head raised, set the reference for arterial pressure measurement at the level of the external auditory meatus. [[K7 s. 1393]]',
    'In cerebral oedema, raising the head by 20° is among the cerebral protection measures. [[K7 s. 1393]]',
    'The external auditory meatus is the anatomical reference used to assess cerebral perfusion pressure when the head is raised. [[K7 s. 1393]]',
    'Measure arterial pressure at head level by zeroing the arterial pressure transducer at the level of the external auditory meatus. [[K7 s. 1393]]'
  ],
  hilus: [
    'Follow the order in which the same structures are handled when the liver is separated and the graft is connected. [[K7 s. 1398]]',
    'In the classic technique the vena cava is clamped both above and below the liver. [[K7 s. 1398]]',
    'The infrahepatic caval anastomosis is completed, and after the venous anastomoses the caval clamps are released first. [[K7 s. 1398]]',
    'The portal vein is the first vessel to be clamped, and the portal clamp is released slowly after the cava is opened. [[K7 s. 1398]] With this order, systemic venous return is restored first, and then the recipient\'s blood washes the preservation fluid out of the graft and carries it into the circulation. [[K7 s. 1398]]',
    'The hepatic artery is ligated during dissection, and the arterial circulation of the graft is completed by an anastomosis made after reperfusion. [[K7 s. 1398]]',
    'The common bile duct is ligated during dissection, and biliary reconstruction is left to the end. [[K7 s. 1398]]'
  ],
  evre: [
    'During dissection, compression of a large vessel can impair venous return, whereas opening an intra-abdominal varix can quickly lead to severe blood loss. [[K7 s. 1394]]',
    'If venous return falls during the anhepatic phase, volume may be needed, but the risk of graft congestion when the clamps are released limits volume therapy. [[K7 s. 1400]]',
    'Releasing the caval clamps restores venous return to the heart, and when the portal clamp is released, the preservation fluid in the graft and the substances that accumulated during ischaemia enter the circulation. [[K7 s. 1398]]'
  ],
  metabolizma: [
    'When the liver is removed while transfusion continues, citrate metabolism stops. [[K7 s. 1400]] If cardiac function is impaired, check the ionised calcium level and use this result to assess the need for calcium chloride. [[K7 s. 1400]] After repeated doses, the same measurement is used to prevent the treatment from causing hypercalcaemia. [[K7 s. 1400]]',
    'When assessing progressive acidosis on arterial blood gas analysis, bear in mind that the liver cannot clear metabolites coming from the bowel and lower body. [[K7 s. 1400]] Monitoring the need for alkali with serial blood gases helps prevent excessive bicarbonate administration. [[K7 s. 1400–1401]]',
    'When the clamp is released, consider the two sources of potassium together: the preservation fluid left in the graft and the tissues left distal to the clamp. [[K7 s. 1401]] Together with the acidosis and the rise in blood volume that accompany reperfusion, this load can disturb the cardiac rhythm. [[K7 s. 1401]]'
  ],
  donus: [
    'Cold, acidotic, potassium-rich fluid emptying into the cava can cause sudden hypotension, right heart dysfunction, arrhythmia or cardiac arrest. [[K7 s. 1394–1395]]',
    'In severe endothelial dysfunction the graft may not be adequately perfused, and ischaemia–reperfusion injury can rarely result in primary graft non-function. [[K7 s. 1395]]',
    'During the anhepatic phase, tissue plasminogen activator rises while plasminogen activator inhibitor and α₂-antiplasmin fall. [[K7 s. 1401]] These changes may explain the hyperfibrinolysis that is common at reperfusion. [[K7 s. 1401]] The question here is whether the clot that has formed is being dissolved, and viscoelastic testing can show this process. [[K7 s. 1400–1401]]'
  ],
  inceleme: [
    'To assess graft function, prothrombin time, bilirubin, aminotransferases and lactate are assessed together. [[K7 s. 1402]] A liver biopsy is needed to establish the specific cause of a change in these results. [[K7 s. 1402]]',
    'When the perfusion of the graft is in question, the first question is whether the hepatic artery is patent and whether blood is passing through it. [[K7 s. 1395]] In hepatic or portal vessel thrombosis, ultrasound may suggest the diagnosis, and confirmation with angiography is possible. [[K7 s. 1402]]',
    'When renal function deteriorates, assess the periods of hypotension during surgery and the back-pressure in the renal veins during caval clamping. [[K7 s. 1402]] Also take into account the effects of ciclosporin and antibiotics on the kidney after surgery. [[K7 s. 1402]]',
    'When neurological status deteriorates after transplantation, consider intracranial haemorrhage and encephalopathy, as well as osmotic demyelination due to a rapid rise in sodium. [[K7 s. 1402]] Also consider immunosuppressant toxicity. Measuring the drug level may help. [[K7 s. 1402]]'
  ],
  izlem: [
    'A recipient who is comfortable, cooperative, physiologically stable and not bleeding can be considered for extubation at the end of surgery. [[K7 s. 1395]] [[K7 s. 1400]]',
    'When monitoring graft function, do not delay checking the patency and flow of the hepatic artery. [[K7 s. 1395]] In a recipient of a living-donor transplant, many centres monitor hepatic artery flow overnight with an implanted Doppler probe. [[K7 s. 1396]]',
    'In the living donor, adequate analgesia allows comfortable extubation at the end of surgery. [[K7 s. 1396]] A TAP block and a rectus sheath block can be used together. [[K7 s. 1396]]'
  ]
};
const kl13cSekil = (id, baslik, dip = '') => `<div class="viz kl13c-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl13c_${id}">${KL13C_OKUMA[id].map(t => '<p>'+t+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${dip ? '<p class="viz-foot">'+dip+'</p>' : ''}</div>`;
const KL13C_NAV = [['rez','Resection'],['aday','Transplant candidate'],['hazirlik','Preparation and brain'],['cerrahi','Surgical sequence'],['evre','Dissection and clamping'],['reper','Reperfusion'],['sonra','Recipient and donor'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
SAYFALAR['dersler/klinik/13c'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 13 · Lesson 13c', baslik:'Liver resection and liver transplantation',
  lede:'How do you change the anaesthetic plan during dissection of the liver, interruption of venous return and reperfusion of the graft? [[K7 s. 1394–1395]]',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${KL13C_NAV.map(([id,ad])=>'<button type="button" data-scroll="kl13c-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl13c-rez"><h2>Perfusion and bleeding during resection</h2>
<p class="intro">In liver surgery, maintaining circulating volume supports organ perfusion, but a high central venous pressure (CVP) engorges the liver with blood and can increase surgical bleeding. [[K7 s. 1389]]</p>
${kl13cSekil('denge','Volume, central venous pressure and cut-surface bleeding','The slider changes the relative volume; the gauges and flows are schematic, and the book gives no numerical CVP target. [[K7 s. 1389]]')}
<p>Repair of liver lacerations, drainage of abscesses and resection of primary or metastatic tumours are common procedures. [[K7 s. 1389]] In many patients up to 80–85% of the liver can be resected. [[K7 s. 1389]] Comorbidities, frailty and the possibility of serious blood loss make care difficult. [[K7 s. 1389]] Hepatitis and cirrhosis complicate anaesthetic management and increase perioperative mortality. [[K7 s. 1389]]</p>
<ul><li><b>Preparing for bleeding.</b> Multiple large-bore intravenous lines, central venous access and blood warmers are required. [[K7 s. 1389]] If massive transfusion is expected, a rapid infusion device is convenient, and arterial pressure is usually monitored directly and continuously. [[K7 s. 1389]]</li>
<li><b>Goal-directed fluid therapy.</b> A single CVP measurement does not reliably indicate volume status. [[K7 s. 1389]] Care is needed when inserting a Doppler or TEE probe in a patient with oesophageal varices. [[K7 s. 1389]] Hypotensive anaesthesia is avoided because it may impair liver function. [[K7 s. 1389]]</li>
<li><b>Drainage.</b> The contents of an abscess or cyst can contaminate the peritoneal cavity. [[K7 s. 1390]] If a hydatid cyst is opened, the spread of Echinococcus antigens can cause anaphylaxis. [[K7 s. 1390]]</li>
<li><b>After resection.</b> Hypoglycaemia, coagulopathy and sepsis may develop after extensive resection. [[K7 s. 1390]] Liver dysfunction, bleeding from the surgical field and blood loss due to coagulopathy are monitored. [[K7 s. 1390]]</li>
<li><b>Recovery.</b> Incisional pain may delay mobilisation and healing, and coagulopathy may limit the use of epidural analgesia. [[K7 s. 1390]] A transversus abdominis plane (TAP) block can be effective. [[K7 s. 1390]] Mechanical ventilation may be needed after extensive resection or in markedly frail patients. [[K7 s. 1390]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl13c-aday"><h2>The transplant candidate and risk on the waiting list</h2>
<p class="intro">Orthotopic transplantation is considered for life-threatening complications of end-stage liver disease, particularly when medication or surgery other than transplantation cannot control them. [[K7 s. 1397]]</p>
${kl13cSekil('meld','Risk of death within three months without transplantation','Only the two marked points are values from the text of the book; the dashed curve is a schematic line through these two points and is not used to read intermediate values. The figure on the same page of K7 (Figure 34–1) shows the relationship between MELD and three-month mortality, but it does not coincide with the two values in the paragraph. [[K7 s. 1392]]')}
<p>In the figure, select the two scores in turn and compare the length of the bars. The two values shown are the mortality probabilities given in the text of the book. [[K7 s. 1392]] The question the score answers is how long the patient can survive with their own liver without a transplant. [[K7 s. 1391–1392]]</p>
<p>In fulminant failure after viral hepatitis or a hepatotoxin, transplantation is performed if survival with medical treatment alone is not expected. [[K7 s. 1397]] In the US practice described in the book, UNOS uses the Model for End-Stage Liver Disease (MELD) to set priority on the waiting list. [[K7 s. 1391–1392]]</p>
<div class="note"><b>The MELD calculation in K7.</b> Take serum creatinine and total bilirubin in mg/dL and use the INR as the third input. [[K7 s. 1392]] The lower limit for each input is 1.0, and the upper limit for creatinine is 4.0. [[K7 s. 1392]] The expression printed in the book is <span class="kl13c-formul">10 × [0.957 × ln(creatinine) + 0.378 × ln(bilirubin) + 1.120 × ln(INR)]</span>, and the result is rounded to the nearest whole number. [[K7 s. 1392]]</div>
<h3>Which patients are assessed?</h3>
${kl13cSekil('adaylik','See the site of the disease and its group in K7','The anatomy is schematic; the group is according to the K7 table. The full list is in the cards below. [[K7 s. 1391]]')}
<div class="kl13c-kartlar"><article class="card"><h4>Child</h4><p>In order of frequency: biliary atresia, inborn errors of metabolism, then postnecrotic cirrhosis. [[K7 s. 1397]] Among the metabolic causes, α₁-antitrypsin deficiency, Wilson's disease, tyrosinaemia and Crigler–Najjar type I stand out. [[K7 s. 1397]]</p><p>The book's table also includes congenital hepatic fibrosis, Alagille and Byler diseases, and glycogen and lysosomal storage diseases. [[K7 s. 1391]] Haemophilia, protoporphyria, familial hypercholesterolaemia and primary hyperoxaluria are also listed. [[K7 s. 1391]]</p></article>
<article class="card"><h4>Adult</h4><p>Common causes are postnecrotic (non-alcoholic) cirrhosis, primary biliary cirrhosis and sclerosing cholangitis; primary liver malignancies are less common. [[K7 s. 1397]]</p><p>Besides primary sclerosing cholangitis and primary hepatocellular malignancies, the table lists autoimmune hepatitis, cryptogenic or alcoholic cirrhosis, viral hepatitis with cirrhosis and chronic viral hepatitis. [[K7 s. 1391]] Non-alcoholic steatohepatitis, fulminant hepatitis, hepatic vein thrombosis and familial amyloid polyneuropathy are also among the indications. [[K7 s. 1391]]</p></article>
<article class="card"><h4>Absolute contraindications in K7</h4><p>Active sepsis, active substance or alcohol abuse and advanced heart disease are in this group. [[K7 s. 1391]] Extrahepatic malignancy, metastatic malignancy and cholangiocarcinoma are also listed. [[K7 s. 1391]]</p></article>
<article class="card"><h4>Relative contraindications in K7</h4><p>Severe obesity, severe pulmonary hypertension, severe cardiomyopathy and HIV infection with a high viral load are in this group. [[K7 s. 1391]]</p></article></div>
<p>In a new programme, a credentialed anaesthetist with training and experience in transplant anaesthesia is appointed to lead the service. [[K7 s. 1390]] A dedicated team cares for all recipients and understands both how candidates are selected and the perioperative implications of coronary artery disease, cirrhotic cardiomyopathy, portopulmonary hypertension, hepatopulmonary and hepatorenal syndromes, encephalopathy and cerebral oedema. [[K7 s. 1390]] With this approach, transfusion and postoperative ventilation requirements have fallen and intensive care stays have become shorter. [[K7 s. 1390]]</p></section>

<section class="wrap blk ders-sec" id="kl13c-hazirlik"><h2>Preparing the recipient for surgery</h2>
<p class="intro">Endothelial dysfunction in liver disease affects the heart, brain, kidneys and lungs, so organ support continues after surgery. [[K7 s. 1393]]</p>
${kl13cSekil('bas','Position of the bed and transducer in cerebral oedema')}
<p>Most candidates have a high MELD score, jaundice, renal failure and coagulopathy. [[K7 s. 1392]] Severe wasting and massive ascites may be present, with a frequently increased cardiac index and reduced systemic vascular resistance. [[K7 s. 1392–1393]]</p>
<ul><li><b>Heart and lungs.</b> Cirrhotic cardiomyopathy, hepatopulmonary syndrome or portopulmonary hypertension may be seen, and the two lung conditions may coexist. [[K7 s. 1393]] Many centres use a central venous catheter and TEE rather than a routine pulmonary artery catheter, but suspected portopulmonary hypertension or cirrhotic cardiomyopathy may change the choice. [[K7 s. 1393]]</li>
<li><b>Kidney.</b> Hepatorenal syndrome may progress to acute tubular necrosis. [[K7 s. 1393]] If renal function is very limited or absent, immediate access to continuous venovenous haemodialysis (CVVHD) during surgery can make volume and electrolyte management easier. [[K7 s. 1393]] In severe impairment, sodium and potassium can be managed closely by adjusting the dialysate composition. [[K7 s. 1393]]</li>
<li><b>Brain.</b> Encephalopathy may be followed by cerebral oedema. [[K7 s. 1393]] To protect cerebral perfusion, head elevation may be supplemented by mild hypothermia, mild hypocapnia and a vasopressor to support the mean arterial pressure. [[K7 s. 1393]]</li></ul>
<div class="card"><h3>Recipient with raised intracranial pressure or at risk of it</h3>
<ul><li>Monitor intracranial pressure (ICP) if possible; the targets are ICP &lt;20 mmHg, cerebral perfusion pressure &gt;50 mmHg and mean arterial pressure &gt;60 mmHg. [[K7 s. 1395]]</li>
<li>Raise the head of the bed by 20–25°, control the airway and ventilation, and adjust sedation, for example with propofol. [[K7 s. 1395]] If necessary, support the pressure with vasopressin or noradrenaline (norepinephrine). [[K7 s. 1395]]</li>
<li>For this special situation the book lists controlled hypothermia (32–33 °C), glycaemic control, effective treatment of metabolic acidosis and coagulopathy, and CVVHD. [[K7 s. 1395–1396]]</li></ul></div>
<h3>Before induction</h3>
${kl13cSekil('erisim','Antecubital access for rapid infusion')}
<ul><li><b>Access and temperature.</b> Because bleeding can occur in every phase, establish multiple venous lines of 14 G or larger above the diaphragm. [[K7 s. 1399]] A special 8.5 F catheter placed in the antecubital vein can be connected to the rapid infusion device. [[K7 s. 1399]] Prepare a large central catheter, a ready-to-use rapid infusion pump, a fluid warmer and forced-air surface warming. [[K7 s. 1393]] [[K7 s. 1399]]</li>
<li><b>Monitoring.</b> Throughout surgery, measure arterial pressure directly and monitor urine output via an indwelling urinary catheter. [[K7 s. 1399]] Serial haematocrit guides red cell replacement. [[K7 s. 1399]] Frequent measurements of arterial blood gases, electrolytes, ionised calcium and glucose reveal metabolic disturbances early. [[K7 s. 1399]]</li>
<li><b>Haemostasis.</b> PT, activated partial thromboplastin time, fibrinogen and platelet count may be assessed frequently. [[K7 s. 1399]] Bedside TEG, ROTEM or Sonoclot helps assess overall clot formation, platelet function and fibrinolysis. [[K7 s. 1399–1400]]</li>
<li><b>Airway.</b> Most patients are considered to have a full stomach because of marked abdominal distension or recent upper gastrointestinal bleeding. [[K7 s. 1400]] Rapid sequence induction is usually performed; a semi-recumbent position with the back raised helps prevent rapid desaturation and aids ventilation until the abdomen is opened. [[K7 s. 1400]] Hyperventilation is avoided unless ICP is raised. [[K7 s. 1400]]</li>
<li><b>Maintenance.</b> Intravenous fentanyl or sufentanil is usually added to isoflurane or sevoflurane. [[K7 s. 1400]] In severe encephalopathy, the volatile agent concentration is kept below one minimum alveolar concentration. [[K7 s. 1400]] Nitrous oxide is usually avoided. [[K7 s. 1400]]</li></ul>
<p><a href="#/dersler/klinik/13b">Multi-organ effects and perioperative management of cirrhosis</a> · <a href="#/dersler/fizik/06b">Measuring arterial pressure and zeroing the transducer</a></p></section>

<section class="wrap blk ders-sec" id="kl13c-cerrahi"><h2>Vascular and biliary connections of the graft</h2>
<p class="intro">In transplantation, dissection, the anhepatic phase and the neohepatic phase, in which the new liver is perfused, follow one another. [[K7 s. 1394]]</p>
${kl13cSekil('hilus','Which structure is clamped and which is reconnected?')}
<ol><li><b>Dissection.</b> The liver is freed through a hockey-stick incision, and the hepatic artery and common bile duct are ligated. [[K7 s. 1398]] The connections of the inferior vena cava and portal vein remain; large abdominal varices can prolong this phase and increase blood loss. [[K7 s. 1398]]</li>
<li><b>Removal of the liver.</b> When the graft is ready, the portal vein is clamped first, then the vena cava above and below the liver, and the liver is removed. [[K7 s. 1398]] In the classic technique the graft is anastomosed to the suprahepatic and infrahepatic vena cava and to the portal vein. [[K7 s. 1398]] Venovenous bypass may be used, or in the piggyback technique the vena cava is only partially occluded. [[K7 s. 1398]]</li>
<li><b>Reconstruction.</b> When the venous anastomoses are complete, the caval clamps are released first, then the portal clamp is slowly released. [[K7 s. 1398]] The hepatic artery anastomosis completes the circulation. [[K7 s. 1398]] The donor common bile duct is usually joined to the recipient's common bile duct, or a Roux-en-Y choledochojejunostomy is performed. [[K7 s. 1398]]</li></ol></section>

<section class="wrap blk ders-sec" id="kl13c-evre"><h2>Circulation during dissection and the anhepatic phase</h2>
<p class="intro">Vessel compression and bleeding can lower the pressure during dissection, whereas once the caval clamp is applied the same finding may be due to interruption of venous return to the heart. [[K7 s. 1394]]</p>
${kl13cSekil('evre','Step through the operation and follow venous return to the heart','The flow paths and the return gauge are schematic. [[K7 s. 1394]] The second step shows full caval clamping without bypass; in the piggyback technique the cava is only partially occluded. [[K7 s. 1398]]')}
<h3>Blood loss during dissection</h3>
<p>Pre-existing coagulopathy, thrombocytopenia and previous abdominal surgery markedly increase blood loss. [[K7 s. 1399]] Large collaterals between the portal and systemic veins also cause bleeding from the abdominal wall. [[K7 s. 1399]] Cell salvage techniques can reduce the need for donor red cells. [[K7 s. 1399]] <a href="#/dersler/fizyoloji/73">Transfusion physiology</a></p>
<ul><li><b>Transfusion target.</b> In blood loss, red cell support is adjusted to keep haemoglobin above 7 g/dL. [[K7 s. 1393]] Keeping the CVP low while maintaining systemic arterial pressure limits bleeding during dissection and graft congestion, with the resulting loss of function, during and after reperfusion. [[K7 s. 1394]]</li>
<li><b>Bleeding and test results.</b> With a well-functioning new liver most coagulopathies resolve. [[K7 s. 1394]] If there is no bleeding problem, correcting clotting defects before or during surgery is usually unnecessary. [[K7 s. 1394]] Fibrinolysis, low ionised calcium and hypothermia are corrected because they can increase bleeding. [[K7 s. 1394]] Intraoperative platelet and fresh frozen plasma transfusion is associated with reduced long-term survival. [[K7 s. 1394]]</li>
<li><b>Massive transfusion.</b> Hypothermia, coagulopathy, hyperkalaemia, citrate-related hypocalcaemia and transmission of infectious agents are possible complications. [[K7 s. 1399]] Monitor ionised calcium closely and give calcium salt when needed. [[K7 s. 1394]]</li>
<li><b>Sodium and potassium.</b> Rapid correction of hyponatraemia can cause osmotic demyelination. [[K7 s. 1394]] In hyperkalaemia, diuresis, only washed red cells if red cells are needed, or CVVHD may be required. [[K7 s. 1394]]</li></ul>
<h3>While the liver is out of circuit</h3>
${kl13cSekil('metabolizma','Which load accumulates, and which measurement guides treatment?','The gauges are schematic; the numbers in the book are calcium chloride 1 g and a transient rise in potassium of 1–2 mEq/L at reperfusion. [[K7 s. 1400–1401]]')}
<p>The anhepatic phase begins when blood inflow to the liver is cut off and ends with reperfusion of the graft. [[K7 s. 1394]] Some centres use venovenous bypass to prevent visceral congestion, increase venous return and possibly preserve renal function. [[K7 s. 1394]]</p>
<ul><li><b>Low flow.</b> Partial or complete clamping of the vena cava can severely reduce return to the heart, especially in a recipient with hepatocellular carcinoma and few varices. [[K7 s. 1394]] To prevent clotting at low flow, many centres give 3000 units of heparin intravenously 3 minutes before caval clamping if coagulation is normal. [[K7 s. 1394]] [[K7 s. 1400]] A vasopressor may be needed so that volume given to support return does not overload the graft. [[K7 s. 1400]]</li>
<li><b>Citrate load.</b> Citrate from blood products cannot be metabolised without the liver, and hypocalcaemia and secondary myocardial depression develop. [[K7 s. 1400]] Assessing the need for intermittent calcium chloride (1 g) with ionised calcium prevents hypercalcaemia from over-replacement. [[K7 s. 1400]]</li>
<li><b>Acid load.</b> Acidosis progresses because acidic metabolites from the bowel and lower body cannot be cleared. [[K7 s. 1400]] The acid–base disturbance on arterial blood gas analysis guides bicarbonate administration. [[K7 s. 1400]] Excess causes hypernatraemia and hyperosmolality and worsens the metabolic alkalosis that follows massive transfusion. [[K7 s. 1400–1401]] If a large amount of alkali is needed, trometamol may be considered. [[K7 s. 1401]]</li>
<li><b>Glucose.</b> Hypoglycaemia can occur while the liver is absent, whereas hyperglycaemia is more common after reperfusion. [[K7 s. 1401]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl13c-reper"><h2>When the portal clamp is released</h2>
<p class="intro">The sudden circulatory disturbance that follows perfusion of the graft and the ischaemia–reperfusion injury in the graft tissue are based on separate mechanisms. [[K7 s. 1394–1395]]</p>
${kl13cSekil('donus','Link the finding at reperfusion to its mechanism','The ECG, arterial pressure and viscoelastic test traces are schematic. [[K7 s. 1394–1395]] [[K7 s. 1401]]')}
<ul><li><b>Potassium and acid.</b> Potassium from the preservation fluid and from the tissues distal to the clamp can transiently raise the recipient's serum potassium by up to 1–2 mEq/L. [[K7 s. 1401]] Especially if bypass has not been used, the acid load from ischaemic tissue in the lower body can increase systemic acidosis, and some recommend sodium bicarbonate beforehand. [[K7 s. 1401]]</li>
<li><b>Circulation.</b> The fluid returning from the graft may also carry embolic material and vasoactive substances. [[K7 s. 1394]] A sudden rise in volume, acidosis and hyperkalaemia can cause tachyarrhythmia or, more often, bradyarrhythmia. [[K7 s. 1401]] Giving calcium chloride and sodium bicarbonate beforehand can partly prevent the effects of the reperfusion syndrome, but inotropic support is often needed as well. [[K7 s. 1394–1395]] [[K7 s. 1401]]</li>
<li><b>Embolism.</b> Air that enters the sinusoids after the organ has been removed can cause pulmonary or paradoxical systemic embolism when the three venous clamps are released and perfusion is restored. [[K7 s. 1401]] Extensive arteriovenous shunts may explain systemic passage, and thromboembolism after reperfusion is also possible. [[K7 s. 1401]]</li>
<li><b>Diffuse oozing.</b> Look for hyperfibrinolysis with bedside viscoelastic testing. [[K7 s. 1401]] When it is found, ε-aminocaproic acid or tranexamic acid, which block plasmin formation, may be indicated; the book does not recommend prophylactic use in transplantation. [[K7 s. 1401]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl13c-sonra"><h2>After transplantation: recipient, living donor and child</h2>
<p class="intro">While graft function and vessel patency are monitored in the recipient, analgesia, early recovery and surgical complications are assessed separately in the healthy living donor. [[K7 s. 1395–1396]]</p>
${kl13cSekil('izlem','What would you monitor in each patient?','The extubation flow is built from the four criteria in the book; the abdominal wall section is schematic. [[K7 s. 1395–1396]] [[K7 s. 1400]] If the course is uneventful, the recipient moves to the transplant ward after observation in intensive care. [[K7 s. 1402]]')}
<p>A recipient with malnutrition, frailty and multiple organ dysfunction needs close support and continuous monitoring until recovery. [[K7 s. 1395]] Many patients are taken to intensive care intubated and mechanically ventilated. [[K7 s. 1400]] If the course is uneventful, after adequate observation the patient may move directly to the transplant ward. [[K7 s. 1402]]</p>
<h3>What is looked for in intensive care?</h3>
${kl13cSekil('inceleme','Choose the investigation that suits the clinical question','The Doppler trace and the sodium curve are schematic. [[K7 s. 1402]]')}
<div class="kl13c-kartlar"><article class="card"><h4>Graft and surgical site</h4><p>For graft dysfunction or failure, PT, serum bilirubin, aminotransferase activity and lactate are monitored; a specific diagnosis requires liver biopsy. [[K7 s. 1402]] Continuing bleeding, bile leak or vessel thrombosis may require surgical re-exploration. [[K7 s. 1395]] Also consider biliary stricture and hepatic or portal vessel thrombosis. [[K7 s. 1402]] Especially when vessel thrombosis is suspected on ultrasound, the diagnosis is confirmed with angiography. [[K7 s. 1402]]</p></article>
<article class="card"><h4>Kidney, fluid and respiration</h4><p>Fluid overload, metabolic alkalosis, hypokalaemia, respiratory failure and pleural effusion may be seen. [[K7 s. 1402]] Hypotension, raised renal vein pressure during caval clamping, and ciclosporin or antibiotic nephropathy can contribute to acute kidney injury or failure. [[K7 s. 1402]]</p></article>
<article class="card"><h4>Neurological status</h4><p>Look for seizures, intracranial haemorrhage, encephalopathy, osmotic demyelination due to an abrupt rise in sodium, and neurotoxicity due to immunosuppressants. [[K7 s. 1402]] Measuring immunosuppressant blood levels can help avoid toxicity. [[K7 s. 1402]]</p></article>
<article class="card"><h4>Infection</h4><p>Immunosuppression is managed carefully to reduce the risk of sepsis. [[K7 s. 1395]] Because systemic infections are common, many centres give antibiotic and antifungal prophylaxis. [[K7 s. 1402]]</p></article></div>
<h3>Rejection and survival</h3>
<p>In the series reported in the book, one-year survival exceeds 80–85% in some centres and five-year survival is 50–60%. [[K7 s. 1397]] Accumulated experience, a better understanding of transplantation, assessment with TEE and improvements in monitoring have contributed to better outcomes. [[K7 s. 1398]]</p>
<ul><li><b>Immune response.</b> Ciclosporin and tacrolimus suppress the production of interleukin-2 (IL-2) and other cytokines by helper CD4 T cells. [[K7 s. 1397]] IL-2 is necessary for the formation and proliferation of the cytotoxic T cells responsible for graft rejection and for the activation of B cells that provide the T-cell-dependent humoral response. [[K7 s. 1397]]</li>
<li><b>Choice of drug.</b> A corticosteroid and an agent such as mycophenolate or azathioprine are usually added to ciclosporin initially. [[K7 s. 1397]] Tacrolimus is effective in rejection resistant to ciclosporin and is the preferred alternative to ciclosporin as the primary immunosuppressant. [[K7 s. 1397]] The book describes the use of anti-OKT-3, a monoclonal antibody directed against lymphocytes, in steroid-resistant acute rejection. [[K7 s. 1397–1398]]</li></ul>
<div class="note plain"><b>Atlas note.</b> The book regards anti-OKT-3 (muromonab-CD3) as useful in steroid-resistant rejection; this drug was withdrawn from the market in 2010 and has no place in current treatment.</div>
<h3>Donor safety and paediatric transplantation</h3>
<p>Reduced-size grafts and living donors have increased the number of organs that can be transplanted in children, and one-year survival of 90% is reported in selected paediatric centres. [[K7 s. 1396]] The living-donor option widens the organ pool but exposes a healthy person to the risk of illness and death. [[K7 s. 1396]] Given the emotional pressure family members may feel, the donor must give informed consent voluntarily. [[K7 s. 1396]]</p>
<ul><li><b>Blood loss.</b> Most donor anaesthesia protocols keep the CVP below 5 cmH₂O to reduce bleeding. [[K7 s. 1396]]</li>
<li><b>Complications in the donor.</b> Transient liver dysfunction, wound infection, postoperative bleeding, portal vein thrombosis, bile leak and, very rarely, death have been reported. [[K7 s. 1396]] The more frequent brachial plexus injury may be related to retraction of the rib cage. [[K7 s. 1396]]</li></ul>
<div class="card"><h3>Case in the book · Fulminant failure after wild mushrooms</h3><p>A 23-year-old woman who ate wild mushrooms develops fulminant liver failure, and survival without transplantation is not expected. [[K7 s. 1396–1397]] What determines the indication here is that survival with medical treatment alone is not considered likely after a hepatotoxin. [[K7 s. 1397]]</p></div></section>

<section class="wrap blk ders-sec" id="kl13c-p1"><h2>Part I · Multiple true–false</h2><p>Evaluate each statement independently.</p>
<div class="viz"><div data-viz="mtf" data-q="kl13c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl13c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl13c-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl13c-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>A 23-year-old woman who has developed fulminant liver failure after eating wild mushrooms is not expected to survive without transplantation. [[K7 s. 1396–1397]] How would you prepare the operating theatre, and what changes would you expect during the surgical phases?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>Explain the expected survival with medical treatment in hepatotoxin-induced fulminant failure and the urgency of transplantation. [[K7 s. 1397]]</li>
<li>Describe how you would prepare for large-bore venous access, rapid infusion, warming, invasive arterial pressure monitoring and viscoelastic testing. [[K7 s. 1399–1400]] If there is a risk of cerebral oedema, add the cerebral perfusion targets. [[K7 s. 1395–1396]]</li>
<li>In dissection bleeding, aim for adequate systemic pressure together with a low CVP. [[K7 s. 1394]] In the anhepatic phase, follow venous return, ionised calcium and blood gases. [[K7 s. 1400]]</li>
<li>Anticipate bradyarrhythmia, hyperkalaemia, acidosis, embolism and hyperfibrinolysis at reperfusion. [[K7 s. 1401]] Afterwards, monitor the graft's laboratory indicators and hepatic artery flow. [[K7 s. 1395]] [[K7 s. 1402]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Mark the portal vein clamp site and the two caval clamp sites, and explain in which order the clamps are released after the venous anastomoses. [[K7 s. 1398]]</div>
<div class="note plain"><b>Follow-up questions.</b> Why might a recipient with few varices tolerate caval clamping badly? [[K7 s. 1394]] Which measurement guides calcium replacement? [[K7 s. 1400]] Which finding supports an antifibrinolytic at reperfusion? [[K7 s. 1401]]</div></section>
<section class="wrap blk ders-sec" id="kl13c-ozet"><h2>Summary</h2><ul class="ozet">
<li>A low CVP during dissection helps reduce bleeding; adequate circulating volume and systemic arterial pressure must be maintained. [[K7 s. 1389]] [[K7 s. 1394]]</li>
<li>Caval clamping can reduce venous return, and citrate and acid loads accumulate during the anhepatic phase. [[K7 s. 1394]] [[K7 s. 1400]]</li>
<li>Reperfusion may be accompanied by hypotension, arrhythmia and hyperfibrinolysis. [[K7 s. 1394–1395]] [[K7 s. 1401]]</li>
<li>Graft function and hepatic artery flow are monitored in the recipient, and analgesia and surgical complications in the donor. [[K7 s. 1395–1396]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="13c"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/13b">← Cirrhosis: multi-organ effects and perioperative management</a><a href="#/dersler/klinik/14a">Next: Diabetes mellitus: perioperative glycaemic management →</a></nav></section>`
};
