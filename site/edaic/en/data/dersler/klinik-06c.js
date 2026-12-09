VERI.sorular = VERI.sorular || {};
VERI.sorular['kl06c-1'] = {
  no: 1, kok: 'Protecting the airway before lung resection', kagit: 'Paper B · Clinical', kaynak: '[[K7 s. 1050–1053]]',
  onermeler: [
    {t:'In massive haemoptysis the most common cause of death is a fall in circulating blood volume.', d:false, n:'Asphyxia from blood or clot obstructing the airway is the main cause of death. [[K7 s. 1051]]'},
    {t:'In an intubated patient, an existing bronchial blocker is left in place until resection.', d:true, n:'The blocker tamponades the bleeding side and is left in place until the lung is resected. [[K7 s. 1051]]'},
    {t:'In a patient with a bullous lung, nitrous oxide helps to shrink the air space.', d:false, n:'Nitrous oxide is contraindicated because it can expand the air space and cause rupture. [[K7 s. 1052]]'},
    {t:'In patients with a lung abscess, the affected lung should preferably be dependent during induction.', d:true, n:'Rapid sequence induction and double-lumen intubation are generally recommended with the diseased side down. [[K7 s. 1052]]'},
    {t:'Most bronchopleural fistulae require surgical repair.', d:false, n:'Most heal with conservative treatment. Patients undergo surgery if drainage fails. [[K7 s. 1052]]'}
  ]
};
VERI.sorular['kl06c-2'] = {
  no: 2, kok:'Ventilation during tracheal resection', kagit:'Paper B · Clinical', kaynak:'[[K7 s. 1053–1058]]',
  onermeler:[
    {t:'In severe tracheal stenosis, spontaneous ventilation is maintained throughout induction.', d:true, n:'Anaesthesia is induced with an inhalational agent in 100% oxygen while the patient continues to breathe spontaneously. [[K7 s. 1055]]'},
    {t:'In severe stenosis, neuromuscular block reduces the risk of complete obstruction.', d:false, n:'Muscle relaxants are generally avoided because the lumen may close completely after the block. [[K7 s. 1055]]'},
    {t:'When the posterior anastomosis is complete, the original endotracheal tube can be advanced distal to the suture line.', d:true, n:'After resection and suturing of the posterior wall, the armoured tube in the surgical field is removed and the first tube is advanced. [[K7 s. 1055]]'},
    {t:'When jet ventilation is started, the tracheal tube cuff is inflated.', d:false, n:'The catheter crosses the stenosis and the cuff is deflated as jet ventilation begins. [[K7 s. 1057]]'},
    {t:'Postoperative neck flexion reduces tension on the anastomosis.', d:true, n:'To protect the suture line, the neck is flexed as soon as the operation ends. [[K7 s. 1055]]'}
  ]
};
VERI.sorular['kl06c-3'] = {
  no:3, kok:'Diagnostic procedures and single-lung lavage', kagit:'Paper B · Clinical', kaynak:'[[K7 s. 1059–1061]]',
  onermeler:[
    {t:'When the proximal window of the rigid bronchoscope is opened, conventional ventilation through the side arm continues uninterrupted.', d:false, n:'With this method, ventilation is interrupted when the window is opened for suction or biopsy. [[K7 s. 1059]]'},
    {t:'In mediastinoscopy, systemic arterial pressure is monitored from the left arm.', d:true, n:'Because the innominate artery may be compressed, blood pressure is measured in the left arm. [[K7 s. 1060]]'},
    {t:'A pulse oximeter on the right hand can help detect innominate artery compression.', d:true, n:'A right radial arterial line or an oximeter on the right hand can reveal compression that may cause cerebral ischaemia. [[K7 s. 1060]]'},
    {t:'In alveolar proteinosis, the more severely affected lung is lavaged first.', d:true, n:'The more severely affected lung is washed first, and usually a few days are left between the two lavages for the patient to recover. [[K7 s. 1060]]'},
    {t:'At the end of lavage, both lungs are suctioned.', d:true, n:'After both sides are thoroughly suctioned, the double-lumen tube is exchanged for a single-lumen tube. [[K7 s. 1060–1061]]'}
  ]
};

// Her seçenek, şemada birbirine bağlanan iki kavramı ve kaynaklı klinik gerekçeyi taşır.
const KL06C_SEKIL = {
  kanama: [
    ['Spontaneously breathing patient','Awake and not intubated','Continuous 100% oxygen','These patients are usually already hypoxic. [[K7 s. 1051]] A spontaneously breathing, awake, non-intubated patient is given no sedatives, and uninterrupted 100% oxygen is supplied. [[K7 s. 1051]]'],
    ['Need for intubation','Swallowed blood','Rapid sequence induction','The patient may have swallowed a significant amount of blood. [[K7 s. 1051]] The stomach is considered full, and if the patient is not yet intubated, rapid sequence induction is performed. [[K7 s. 1051]]'],
    ['Blocker in place','Intubated patient with a blocker','Preventing cough','If a bronchial blocker is already in place in an intubated patient, sedation is useful to prevent coughing. [[K7 s. 1051]] The blocker stays in place until the bleeding lung is resected. [[K7 s. 1051]]']
  ],
  bul: [
    ['Induction','No isolation yet','Preserve spontaneous breathing','The aim is to maintain spontaneous ventilation until the lung containing the cyst or bulla is isolated with a double-lumen tube or a chest drain is inserted. [[K7 s. 1052]]'],
    ['Gas exchange','Increased dead space','Assist ventilation','Because dead space increases markedly in most patients, breathing needs to be assisted to avoid excessive hypercapnia. [[K7 s. 1052]]'],
    ['Sudden deterioration','Rupture and tension pneumothorax','Immediate chest drain','Sudden hypotension, bronchospasm or an unexpected rise in peak inspiratory pressure may herald rupture. [[K7 s. 1052]] In this situation a chest drain must be inserted immediately. [[K7 s. 1052]]']
  ],
  izolasyon: [
    ['Abscess','Spread of infected contents','Isolate the healthy lung','As soon as the double-lumen tube is placed, both the tracheal and bronchial cuffs are inflated. [[K7 s. 1052]] The bronchial cuff must provide a complete seal before the patient is turned. [[K7 s. 1052]]'],
    ['Fistula','Large air leak into the pleural space','Ventilate the healthy lung','If gas delivered under positive pressure escapes through the fistula, effective ventilation becomes difficult and tension pneumothorax may develop. [[K7 s. 1052]] A correctly placed double-lumen tube isolates the fistula and allows one-lung ventilation of the healthy side. [[K7 s. 1052–1053]]']
  ],
  trakea: [
    ['Induction','Severe obstruction','Spontaneous ventilation','In severe stenosis, inhalational induction is performed in 100% oxygen. [[K7 s. 1055]] Of the potent inhalational agents, sevoflurane, which irritates the airway least, is preferred. [[K7 s. 1055]]'],
    ['Access to the airway','Deep anaesthesia','Rigid bronchoscopy','Anaesthesia is allowed to deepen sufficiently before laryngoscopy. [[K7 s. 1055]] Intravenous lidocaine 1–2 mg/kg can deepen anaesthesia without depressing breathing. [[K7 s. 1055]]'],
    ['Passing the stenosis','Assessment of the lesion','Small tube distally','The surgeon assesses the lumen with a rigid bronchoscope and can dilate it if necessary. [[K7 s. 1055]] After bronchoscopy, if possible, a tracheal tube thin enough to pass the stenosis is advanced distal to the lesion. [[K7 s. 1055]]']
  ],
  anastomoz: [
    ['When the trachea is divided','Trachea divided in the neck','Sterile armoured tube','When a high lesion is approached through the neck, the surgeon guides the sterile armoured tube into the open distal trachea and hands the sterile connecting circuit to the anaesthetist for ventilation. [[K7 s. 1055–1056]]'],
    ['When the posterior wall is sutured','Posterior anastomosis complete','First tube distal again','The resected segment has been removed and the posterior wall joined. [[K7 s. 1055]] The armoured tube in the field can now be removed, and the first tracheal tube can be advanced past the joined ends into the distal trachea. [[K7 s. 1055–1056]]'],
    ['At the end of surgery','Return of spontaneous ventilation','Early extubation','At the end of the procedure, the aim is for the patient to resume spontaneous breathing and undergo early extubation. [[K7 s. 1055]] Flexing the neck immediately reduces tension on the new suture line. [[K7 s. 1055]]']
  ],
  vats: [
    ['Open procedure','Open surgery','One-lung ventilation is preferred','One-lung ventilation is preferred for open procedures. [[K7 s. 1059]]'],
    ['VATS','Thoracoscopic surgery','Needed in almost every procedure','The anaesthetic approach for VATS is generally similar to that for open surgery, but one-lung ventilation is needed in almost all procedures. [[K7 s. 1059]]']
  ],
  jet: [
    ['Pass beyond the stenosis','Jet catheter','Distal to the obstruction','If high-frequency jet ventilation is chosen, a thin catheter is first passed beyond the stenosis and its tip is placed in the distal trachea. [[K7 s. 1055–1057]]'],
    ['Start the jet','When jet ventilation starts','The tracheal tube cuff is deflated','Advancing the catheter and deflating the cuff are separate steps. [[K7 s. 1057]] Once the catheter has crossed the stenosis, the tracheal tube cuff is deflated as jet ventilation is started. [[K7 s. 1057]]'],
    ['Advance from the field','The surgeon advances the catheter distally','Ventilation continues during anastomosis','During resection the surgeon advances the catheter towards the distal trachea. [[K7 s. 1057]] In this way it may be possible to maintain uninterrupted ventilation throughout both the resection and the rejoining of the tracheal ends. [[K7 s. 1057]]']
  ],
  bronkoskop: [
    ['Apnoeic oxygenation','Catheter alongside the bronchoscope','Oxygen insufflation','A small catheter is advanced alongside the bronchoscope and oxygen is delivered through it during apnoea. [[K7 s. 1059]]'],
    ['Conventional ventilation','Ventilating bronchoscope','Ventilation through the side arm','During ventilation through the side arm, the proximal window is closed. [[K7 s. 1059]] When this window is opened for suction or biopsy, ventilation is interrupted. [[K7 s. 1059]]'],
    ['Jet ventilation','Injector-type bronchoscope','Ventilation by jet','An injector-type rigid bronchoscope allows jet ventilation to be delivered during the procedure. [[K7 s. 1059]]']
  ],
  mediasten: [
    ['Systemic pressure','Left arm','Arterial pressure measurement','Because the surgical instrument may compress the innominate artery, blood pressure is measured in the left arm throughout the procedure. [[K7 s. 1060]]'],
    ['Arterial compression','Right radial line or right-hand oximeter','Recognising innominate artery compression','A right radial arterial line or a pulse oximeter on the right hand helps to detect innominate artery compression. [[K7 s. 1060]] This compression can cause cerebral ischaemia. [[K7 s. 1060]]']
  ],
  lavaj: [
    ['Choice of side','More severely affected lung','First lavage','The more severely affected lung is often lavaged first. [[K7 s. 1060]] The patient is given a few days to recover before lavage of the other lung. [[K7 s. 1060]]'],
    ['Isolation','General anaesthesia and double-lumen tube','Watertight cuff seal','Cuff positions are checked and a seal is obtained that prevents fluid passing between the two sides. [[K7 s. 1060]]'],
    ['Washout','Warm isotonic saline','Gravity drainage','Warm isotonic saline is instilled into the lung being treated and the fluid is allowed to drain back by gravity. [[K7 s. 1060]]'],
    ['Completion','Suction of both lungs','Change to a single-lumen tube','At the end of the procedure both lungs are thoroughly suctioned, then the double-lumen bronchial tube is exchanged for a single-lumen tracheal tube. [[K7 s. 1060–1061]]']
  ]
};
const KL06C_RESIM = {
  saha:{
    giris:'In high tracheal resection, when the two tracheal ends are separated, ventilation is maintained through a sterile tube placed from the surgical field. [[K7 s. 1055–1056]]',
    noktalar:[
      [488,420,'Proximal trachea','The trachea in the neck has been divided by the surgeon. [[K7 s. 1055]] When the anastomosis of the posterior wall is complete, the first endotracheal tube is advanced from this side beyond the suture line. [[K7 s. 1055–1056]]'],
      [744,449,'Sterile armoured tube','During resection, the anaesthetist ventilates the lungs through this tube using a sterile breathing circuit. [[K7 s. 1055]]'],
      [489,763,'Tube tip in the distal lumen','The armoured tube enters the distal part of the divided trachea so that gas can reach the distal airway throughout the resection. [[K7 s. 1055–1056]]']
    ]},
  lateral:{
    giris:'In most thoracoscopic procedures the patient lies on their side and the surgeon works through small incisions in the chest wall. [[K7 s. 1059]]',
    noktalar:[
      [566,177,'Lateral decubitus','In most VATS procedures the patient is placed in the lateral decubitus position on the operating table. [[K7 s. 1059]]'],
      [357,199,'Chest wall','The surgeon usually uses a few small incisions in the chest wall to reach the thorax. [[K7 s. 1059]] One-lung ventilation is needed in almost all of these procedures. [[K7 s. 1059]]']
    ]},
  mediasten_res:{
    giris:'The right hand is monitored for innominate artery compression, and systemic blood pressure is measured in the left arm. [[K7 s. 1060]]',
    noktalar:[
      [511,438,'Mediastinoscope','The mediastinoscope gives access to the mediastinal lymph nodes. [[K7 s. 1060]]'],
      [493,761,'Innominate artery','Compression of the artery by the scope can reduce blood flow to the right arm and brain. [[K7 s. 1060]]'],
      [185,493,'Right subclavian artery','Compression can be detected with a right radial arterial line or a pulse oximeter on the right hand. [[K7 s. 1060]]'],
      [328,427,'Right common carotid artery','Innominate artery compression can cause cerebral ischaemia. [[K7 s. 1060]]'],
      [719,655,'Left subclavian artery','Systemic blood pressure is measured in the left arm. [[K7 s. 1060]]'],
      [619,907,'Aortic arch','Pressure on the trachea or great vessels can cause reflex bradycardia. [[K7 s. 1060]]'],
      [536,1160,'Trachea','Before the procedure, the shape of the trachea and whether it is compressed can be assessed with CT or MRI. [[K7 s. 1060]]'],
      [401,886,'Paratracheal lymph node','Assessing the nodes helps diagnose intrathoracic cancers or determine their resectability. [[K7 s. 1060]]']
    ]},
  boyun:{
    giris:'As soon as the operation is complete, the neck is positioned to reduce tension on the suture line of the new anastomosis. [[K7 s. 1055]]',
    noktalar:[
      [479,326,'Direction of the chin','After surgery the neck is kept flexed; flexion is not obvious in this picture, and the picture will be updated. [[K7 s. 1058]]'],
      [388,428,'Neck flexion','After tracheal resection and rejoining of the ends, flexion is maintained for the first 24–48 h. [[K7 s. 1058]]']
    ]}
};
function kl06cSekil(id, baslik) {
  const satirlar = KL06C_SEKIL[id] || [];
  const resim = KL06C_RESIM[id];
  const okuma = resim ? [resim.giris,...resim.noktalar.map(n=>n[3])] : satirlar.map(s=>s[3]);
  return `<div class="viz kl06c-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl06c_${id}">${okuma.map(metin => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>`;
}
const KL06C_NAV = [['kan','Massive haemoptysis'],['bul','Cyst and bulla'],['fistul','Abscess and fistula'],['trakea','Tracheal stenosis'],['onarim','Resection'],['vats','VATS'],['bronkoskop','Bronchoscopy'],['mediasten','Mediastinoscopy'],['lavaj','Lavage'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
SAYFALAR['dersler/klinik/06c'] = {
  grup:'dersler', eyebrow:'Clinical · Chapter 6 · Lesson 06c', baslik:'Bronchopleural fistula, tracheal resection, VATS and diagnostic thoracic procedures',
  lede:'When there is blood, pus, air or lavage fluid, which lung do you protect? When the trachea is divided, by which route do you maintain ventilation?',
  html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${KL06C_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl06c-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl06c-kan"><h2>In massive haemoptysis, protect the airway first</h2>
<p class="intro">In massive haemoptysis the most common cause of death is asphyxia from obstruction of the airway by blood or clot. [[K7 s. 1051]]</p>
${kl06cSekil('kanama','Initial approach according to the patient\'s airway status')}
<p>Massive haemoptysis is generally defined as blood loss from the tracheobronchial tree exceeding 500–600 mL within 24 hours. [[K7 s. 1050]] The main causes are tuberculosis, bronchiectasis, neoplasia and complications of transbronchial or transthoracic biopsy. [[K7 s. 1050–1051]] Arterial rupture from overinflation of the pulmonary artery catheter balloon used to be more common. [[K7 s. 1051]]</p>
<ul><li><b>Bleeding source.</b> If the source cannot be found with a flexible fibreoptic bronchoscope, the patient may be taken to theatre for rigid bronchoscopy. [[K7 s. 1051]] Tamponade can be performed with a bronchial blocker or a Fogarty catheter; laser coagulation or embolisation of the responsible bronchial arteries may be tried. [[K7 s. 1051]]</li>
<li><b>Preparation.</b> Multiple large-bore intravenous catheters are placed. [[K7 s. 1051]] A double-lumen bronchial tube protects the healthy lung from blood and allows the two lungs to be suctioned separately. [[K7 s. 1051]] If the tube cannot be placed or its narrow lumens block easily, a bronchial blocker can be used with a single-lumen tube of internal diameter at least 8 mm. [[K7 s. 1051]]</li>
<li><b>Decision to resect.</b> Immediate resection is reserved for life-threatening massive bleeding; when conditions allow, the patient is prepared for surgery and operated on urgently. [[K7 s. 1051]] Even then surgical mortality may exceed 20%, whereas more than 50% has been reported with medical treatment. [[K7 s. 1051]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl06c-bul"><h2>Why does pressure matter in a cyst or bulla?</h2>
<p class="intro">Positive-pressure ventilation can rupture the air space and cause tension pneumothorax, and this is the greatest anaesthetic risk. [[K7 s. 1051–1052]]</p>
${kl06cSekil('bul','From preserving spontaneous breathing to recognising rupture')}
<p>Cysts and bullae may be congenital or may develop as a result of emphysema. [[K7 s. 1051]] A large bulla can compress the adjacent lung and impair ventilation. [[K7 s. 1051]] These spaces often behave like a one-way valve and may gradually enlarge. [[K7 s. 1051]] Resection may be considered because of progressive dyspnoea or recurrent pneumothorax. [[K7 s. 1051]]</p>
<ul><li><b>Timing and side.</b> Tension pneumothorax can develop on either side before thoracotomy, and on the non-operated side during resection. [[K7 s. 1051–1052]]</li>
<li><b>Choice of gas.</b> Nitrous oxide is contraindicated because it can enlarge the air space and cause rupture. [[K7 s. 1052]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl06c-fistul"><h2>The healthy lung in abscess and bronchopleural fistula</h2>
<p class="intro">In an abscess, isolation prevents infected contents from spilling to the other side; in a fistula it allows the healthy lung to be ventilated despite a large air leak. [[K7 s. 1052–1053]]</p>
${kl06cSekil('izolasyon','Which problem does the same tube solve?')}
<h3>When is the patient turned if there is an abscess?</h3>
<p>An abscess may result from primary lung infection, from a lung tumour obstructing the airway, or, rarely, from haematogenous spread of systemic infection. [[K7 s. 1052]] Rapid sequence intravenous induction and intubation with a double-lumen tube are generally recommended with the affected lung down. [[K7 s. 1052]]</p>
<p>After the bronchial cuff seal is secured, the patient is turned to the lateral decubitus position with the diseased lung uppermost. [[K7 s. 1052]] The diseased side is suctioned frequently throughout the procedure to reduce the likelihood of contaminating the healthy lung. [[K7 s. 1052]]</p>
<details><summary>At what stage can the abscess be uppermost?</summary><p>At induction the diseased side is down. [[K7 s. 1052]] Before turning the patient, place the double-lumen tube and confirm that the bronchial cuff seals. [[K7 s. 1052]] Only then turn the patient so that the diseased side is uppermost. Continue suctioning that side to reduce the risk of contamination. [[K7 s. 1052]]</p></details>
<h3>From drainage to repair in a fistula</h3>
<ul><li><b>Origin.</b> Lung resection (most often pneumonectomy), rupture of an abscess into the pleural cavity, pulmonary barotrauma or spontaneous rupture of a bulla can cause a bronchopleural fistula. [[K7 s. 1052]]</li>
<li><b>Moving to surgery.</b> Most patients recover with conservative treatment; surgery is considered when drainage via a chest drain fails. [[K7 s. 1052]] If there is an empyema the other lung may be contaminated, so the empyema is usually drained before the fistula is closed. [[K7 s. 1052]]</li>
<li><b>After repair.</b> The patient should be extubated as soon as possible. [[K7 s. 1053]]</li></ul>
<p><a href="#/dersler/klinik/06a">Lung isolation and bronchial tubes →</a></p></section>

<section class="wrap blk ders-sec" id="kl06c-trakea"><h2>Assessment and induction in tracheal stenosis</h2>
<p class="intro">As the tracheal lumen progressively narrows, dyspnoea increases; wheeze or stridor may initially be heard only on exertion. [[K7 s. 1053]]</p>
${kl06cSekil('trakea','From induction in severe stenosis to the distal airway')}
<ul><li><b>Indications for resection.</b> The main indications are tracheal stenosis and tumours. Congenital anomalies are a less common indication. [[K7 s. 1053]] Stenosis can develop after penetrating or blunt trauma, tracheal intubation and tracheostomy. [[K7 s. 1053]] Squamous cell and adenoid cystic carcinomas make up most tumours. [[K7 s. 1053]]</li>
<li><b>Symptoms and location.</b> As obstruction progresses, dyspnoea may worsen on lying down, and haemoptysis may occur with tracheal tumours. [[K7 s. 1053]] Computed tomography (CT) or magnetic resonance imaging (MRI) shows the site of the lesion. [[K7 s. 1053]] Flow–volume loops help to confirm the site of obstruction and assess its severity. [[K7 s. 1053–1054]] <a href="#/dersler/fizyoloji/13">Compare the flow–volume loops →</a></li>
<li><b>Preparation.</b> Because most patients have moderate or severe obstruction, premedication is kept to a minimum. [[K7 s. 1055]] The use of an anticholinergic to dry secretions is debated because of the theoretical concern that it may thicken them. [[K7 s. 1055]] Monitoring should include direct arterial pressure measurement. [[K7 s. 1055]]</li>
<li><b>Muscle relaxants and TIVA.</b> Because complete obstruction may develop after neuromuscular block, muscle relaxants are generally avoided at induction. [[K7 s. 1055]] Total intravenous anaesthesia (TIVA) allows anaesthetic to be delivered even if ventilation is interrupted during surgery and prevents leakage of anaesthetic gas into the field. [[K7 s. 1055]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl06c-onarim"><h2>How is ventilation maintained when the trachea is divided?</h2>
<p class="intro">In a high tracheal lesion the surgeon makes a collar incision in the neck, divides the trachea and places a sterile armoured tube in the distal trachea. [[K7 s. 1055–1056]]</p>
${kl06cSekil('saha','From the surgical field to the distal trachea')}
${kl06cSekil('anastomoz','When do you change the ventilation route?')}
<ol><li><b>During resection.</b> The surgeon passes the sterile connecting circuit to the anaesthetist, and while resection proceeds the lungs are ventilated through the armoured tube in the field. [[K7 s. 1055]]</li>
<li><b>When the posterior wall is sutured.</b> When resection and the posterior part of the anastomosis are complete, the armoured tube is removed and the originally placed endotracheal tube is advanced across the suture line. [[K7 s. 1055–1056]]</li>
<li><b>Jet option.</b> For high-frequency jet ventilation the cannula crosses the obstruction and reaches the distal trachea, and the tracheal tube cuff is deflated when the jet is started. [[K7 s. 1055–1057]] The surgeon advances the catheter distally, and jet ventilation can continue uninterrupted throughout resection and re-anastomosis. [[K7 s. 1057]]</li></ol>
${kl06cSekil('jet','Alternative route · Ventilation with a jet catheter')}
${kl06cSekil('boyun','Neck position after the anastomosis')}
<p>At the end of the procedure, return of spontaneous ventilation and early extubation are desired. [[K7 s. 1055]] To reduce tension on the suture line, the neck is flexed immediately after surgery, and this position is maintained for the first 24–48 h. [[K7 s. 1055–1058]]</p>
<p><b>If the lesion is lower,</b> a median sternotomy or right posterior thoracotomy is needed. [[K7 s. 1058]] High-frequency ventilation, or even cardiopulmonary bypass in complex congenital cases, may be required. [[K7 s. 1058]]</p></section>

<section class="wrap blk ders-sec" id="kl06c-vats"><h2>Video-assisted thoracoscopic surgery (VATS)</h2>
<p class="intro">Most lung resections are performed by VATS. [[K7 s. 1059]]</p>
${kl06cSekil('lateral','Patient and chest wall during VATS')}
${kl06cSekil('vats','How does the surgical approach change the ventilation plan?')}
<p>In most procedures the patient is in the lateral decubitus position and the surgeon works through a few small incisions in the chest wall. [[K7 s. 1059]] The book notes that tubeless VATS is also increasingly used. [[K7 s. 1059]]</p>
<p><a href="#/dersler/klinik/06b">One-lung ventilation and hypoxaemia →</a></p></section>

<section class="wrap blk ders-sec" id="kl06c-bronkoskop"><h2>Sharing the airway in bronchoscopy</h2>
<p class="intro">For foreign body removal or tracheal dilatation, rigid bronchoscopy is usually performed under general anaesthesia and the airway is shared with the surgeon or respiratory physician. [[K7 s. 1059]]</p>
${kl06cSekil('bronkoskop','Three routes of oxygen delivery in rigid bronchoscopy')}
<p>These procedures are often brief. [[K7 s. 1059]] After standard intravenous induction, anaesthesia is often maintained with TIVA and a short- or intermediate-acting neuromuscular blocker. [[K7 s. 1059]]</p>
<details><summary>How does the use of muscle relaxants during rigid bronchoscopy differ from their use at induction in severe tracheal stenosis?</summary><p>In standard rigid bronchoscopy for foreign body removal or dilatation, a short- or intermediate-acting muscle relaxant is commonly used during maintenance of anaesthesia. [[K7 s. 1059]] In the induction of a patient with severe obstruction presenting for tracheal resection, the danger of complete closure requires spontaneous ventilation to be preserved. [[K7 s. 1055]]</p></details>
<p><b>Flexible fibreoptic bronchoscopy.</b> Endobronchial stent placement, biopsy under endobronchial ultrasound guidance and laser treatment of airway lesions are performed under general anaesthesia. [[K7 s. 1059]] The airway is secured with an endotracheal tube or laryngeal mask, and inhalational anaesthesia or TIVA may be used for maintenance. [[K7 s. 1059]]</p></section>

<section class="wrap blk ders-sec" id="kl06c-mediasten"><h2>What the two arms tell you in mediastinoscopy</h2>
<p class="intro">The innominate artery may be compressed during the procedure, so systemic arterial pressure and right arm perfusion are monitored for different purposes. [[K7 s. 1060]]</p>
${kl06cSekil('mediasten','Select the finding you want to monitor')}
${kl06cSekil('mediasten_res','Mediastinoscope and aortic arch branches')}
<p>Mediastinoscopy, more commonly used in the past, gives access to the mediastinal lymph nodes to diagnose intrathoracic malignancy or determine its resectability. [[K7 s. 1060]] Preoperative CT or MRI helps to assess tracheal distortion or compression. [[K7 s. 1060]]</p>
<p>The procedure is performed under general anaesthesia with tracheal intubation and neuromuscular block. [[K7 s. 1060]] Because bleeding is difficult to control when it occurs, large-bore 14–16 G intravenous access is mandatory. [[K7 s. 1060]]</p>
<h3>When should you suspect each complication?</h3>
<ul><li><b>Circulation.</b> Pressure on the trachea or great vessels can cause vagal reflex bradycardia, and innominate artery compression can cause cerebral ischaemia. [[K7 s. 1060]] Excessive bleeding may also occur. [[K7 s. 1060]]</li>
<li><b>Pleura and air embolism.</b> Pneumothorax usually becomes apparent after surgery. [[K7 s. 1060]] In this procedure, performed with the head raised 30°, the risk of air embolism is highest during spontaneous ventilation. [[K7 s. 1060]]</li>
<li><b>Nerve injury.</b> The recurrent laryngeal nerve and the phrenic nerve may be injured during surgery. [[K7 s. 1060]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl06c-lavaj"><h2>Unilateral lavage in alveolar proteinosis</h2>
<p class="intro">In pulmonary alveolar proteinosis, surfactant is overproduced and inadequately cleared, and patients present with dyspnoea and bilateral consolidation on the chest radiograph. [[K7 s. 1060]]</p>
${kl06cSekil('lavaj','From choosing the first lung to changing the tube')}
<p>Severe hypoxaemia or progressive dyspnoea may be an indication for bronchoalveolar lavage. [[K7 s. 1060]] The procedure is usually performed in the supine position. [[K7 s. 1060]] Keeping the lung being washed dependent may reduce the risk of fluid passing to the other side, but this position may cause severe ventilation/perfusion mismatch. [[K7 s. 1060]]</p></section>

<section class="wrap blk ders-sec" id="kl06c-p1"><h2>Part I · Multiple true–false</h2>
<div data-viz="mtf" data-q="kl06c-1"></div><div data-viz="mtf" data-q="kl06c-2"></div><div data-viz="mtf" data-q="kl06c-3"></div></section>
<section class="wrap blk ders-sec" id="kl06c-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card"><h3>Case opening</h3><p>A patient scheduled for tracheal resection has dyspnoea that worsens on lying down and stridor on exertion. [[K7 s. 1053]] If severe stenosis is found, how would you plan ventilation from induction until the high tracheal anastomosis is complete?</p></div>
<details><summary>Answer outline</summary><ol>
<li>I locate the lesion with CT or MRI, and assess the site and severity of obstruction with the flow–volume loop. [[K7 s. 1053]]</li>
<li>I keep premedication to a minimum and monitor arterial pressure directly. [[K7 s. 1055]] I preserve spontaneous ventilation at induction with 100% oxygen and sevoflurane, and generally avoid neuromuscular block because of the risk of complete obstruction. [[K7 s. 1055]]</li>
<li>I plan laryngoscopy under deep anaesthesia, followed by assessment with a rigid bronchoscope and possible dilatation. [[K7 s. 1055]] If possible I pass a small tube beyond the stenosis. [[K7 s. 1055]]</li>
<li>During resection I ventilate through the sterile armoured tube in the distal trachea, and when the posterior wall is sutured I advance the first tube beyond the anastomosis. [[K7 s. 1055–1056]]</li>
<li>I aim for return of spontaneous breathing and early extubation, flexing the neck immediately and keeping it in this position for the first 24–48 h. [[K7 s. 1055–1058]]</li></ol></details>
<div class="note plain"><b>Draw/Explain.</b> On a drawing, show where gas enters the distal segment when the trachea is divided, and which tube is removed and which is advanced when the posterior anastomosis is complete. [[K7 s. 1055–1056]]</div>
<h3>Additional questions</h3><ul><li>What do you do with the cuff when starting jet ventilation?</li><li>If the lesion is in the lower trachea, how do the surgical approach and ventilation options change?</li><li>Why might TIVA be preferred if ventilation is intermittent?</li></ul></section>
<section class="wrap blk ders-sec" id="kl06c-ozet"><h2>Summary</h2>
<ul><li>Protect the healthy lung from blood in haemoptysis and from infected contents in an abscess. [[K7 s. 1051–1052]]</li>
<li>Isolate the fistula to ventilate the healthy lung, and aim for extubation as early as possible after repair. [[K7 s. 1052–1053]]</li>
<li>In severe tracheal stenosis preserve spontaneous breathing throughout induction, and neck flexion after the anastomosis. [[K7 s. 1055–1058]]</li>
<li>In mediastinoscopy use the left arm for systemic pressure, and the right hand or a right radial line to detect innominate artery compression. [[K7 s. 1060]]</li>
<li>In lavage, confirm that the cuffs are watertight and drain the warm saline by gravity. [[K7 s. 1060]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="06c"></div>
<nav class="kl06c-gecis" aria-label="Lesson navigation"><a href="#/dersler/klinik/06b">← Lung resection: preoperative assessment, one-lung ventilation and hypoxaemia</a><a href="#/dersler/klinik/06d">Next: Lung transplantation, oesophageal surgery and mediastinal mass →</a></nav></section>`
};
