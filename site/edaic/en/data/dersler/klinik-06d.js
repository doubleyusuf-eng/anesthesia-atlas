VERI.sorular = VERI.sorular || {};
VERI.sorular['kl06d-1'] = {
  no: 1, kagit: 'Paper B · Clinical anaesthesia', kok: 'Regarding perioperative management and physiological consequences in lung transplantation:', kaynak: '[[K7 s. 1061–1064]]',
  onermeler: [
    { t: 'In the transplanted lung the cough reflex below the carina is preserved, but hypoxic pulmonary vasoconstriction is lost.', d: false, n: 'False. Denervation abolishes the cough reflex below the carina, whereas the breathing pattern and hypoxic pulmonary vasoconstriction remain normal. [[K7 s. 1063–1064]]' },
    { t: 'In recipients with a patent foramen ovale, high right atrial pressures increase the risk of paradoxical embolism.', d: true, n: 'True. Raised right atrial pressure can cause paradoxical embolism through right-to-left shunting across a PFO; TOE monitors septal integrity and right ventricular function. [[K7 s. 1062]]' },
    { t: 'In single lung transplantation, division of the bronchial circulation makes the graft particularly prone to pulmonary oedema.', d: false, n: 'False. The predisposition to pulmonary oedema is due to loss of lymphatic drainage, which increases extravascular lung water; loss of the bronchial circulation instead predisposes the bronchial suture line to ischaemic dehiscence. [[K7 s. 1064]]' },
    { t: 'At induction, pressure-controlled ventilation is used to keep tidal volumes below 6 mL/kg and SaO₂ above 92%.', d: true, n: 'True. Permissive hypercapnia and lung-protective ventilation are used; because hypercarbia and acidosis can cause acute right heart failure, inotropic support may be needed. [[K7 s. 1062]]' },
    { t: 'Once the bronchial suture line is complete, flexible bronchoscopy is used to assess it.', d: true, n: 'True. After anastomosis of the pulmonary artery, left atrial cuff and bronchus, the suture line is inspected with flexible bronchoscopy. [[K7 s. 1063]]' }
  ]
};

VERI.sorular['kl06d-2'] = {
  no: 2, kagit: 'Paper B · Clinical anaesthesia', kok: 'Regarding anaesthetic management in oesophageal surgery:', kaynak: '[[K7 s. 1064–1066]]',
  onermeler: [
    { t: 'In transhiatal oesophagectomy, the surgeon\'s hand during blunt dissection in the posterior mediastinum can cause transient profound hypotension.', d: true, n: 'True. Substernal/diaphragmatic retractors and the surgeon\'s hand performing blind blunt dissection can impede cardiac filling, causing profound hypotension and marked vagal stimulation. [[K7 s. 1066]]' },
    { t: 'Most oesophageal tumours are benign leiomyomas, and these are usually located in the proximal oesophagus.', d: false, n: 'False. Most oesophageal tumours are squamous cell carcinomas; adenocarcinomas are less common and leiomyomas are rare; most tumours are in the distal oesophagus. [[K7 s. 1064]]' },
    { t: 'In colonic interposition, the development of progressive metabolic acidosis may be a sign of graft ischaemia.', d: true, n: 'True. In this prolonged procedure, adequate blood pressure, cardiac output and haemoglobin must be maintained for graft viability; progressive metabolic acidosis should be monitored as a sign of graft ischaemia. [[K7 s. 1066]]' },
    { t: 'In patients with systemic sclerosis, organ involvement is confined to the oesophagus, so no additional system assessment is needed.', d: false, n: 'False. Systemic sclerosis is a generalised collagen–vascular disease; renal, cardiac and pulmonary involvement in particular should be assessed, and Raynaud phenomenon should be recognised as common. [[K7 s. 1065]]' },
    { t: 'In gastro-oesophageal reflux surgery, rapid sequence induction is avoided because of the aspiration risk.', d: false, n: 'False. In patients with reflux, preoperative metoclopramide, an H₂-receptor blocker, sodium citrate or a PPI should be considered, and rapid sequence induction should be used. [[K7 s. 1065]]' }
  ]
};

VERI.sorular['kl06d-3'] = {
  no: 3, kagit: 'Paper B · Clinical anaesthesia', kok: 'Regarding a patient with mediastinal adenopathy and superior vena cava (SVC) syndrome:', kaynak: '[[K7 s. 1066–1069]]',
  onermeler: [
    { t: 'The absence of dyspnoea before surgery excludes the risk of severe airway obstruction after induction.', d: false, n: 'False. Severe airway obstruction can develop after induction even when there are no preoperative symptoms; the obstruction is usually distal to the tube tip, and loss of spontaneous breathing can precipitate complete obstruction. [[K7 s. 1067]]' },
    { t: 'Because venous drainage from the upper body is unreliable, at least one large-bore IV cannula is placed in a lower limb.', d: true, n: 'True. Caval compression causes venous pooling and oedema in the upper body, so reliable venous access should be established in the lower limb. [[K7 s. 1067–1068]]' },
    { t: 'In SVC syndrome, cardiac output may fall because of obstructed upper-body venous return, mechanical compression of the heart and pericardial invasion.', d: true, n: 'True. These three mechanisms markedly reduce cardiac output; an echocardiogram is useful to assess cardiac function and pericardial effusion. [[K7 s. 1067]]' },
    { t: 'If there is marked airway compression or SVC syndrome, empirical corticosteroid therapy may be needed before tissue diagnosis.', d: true, n: 'True. Where possible, peripheral node biopsy under local anaesthesia is preferred; if compression is marked, steroids, radiotherapy or chemotherapy may be considered before tissue diagnosis. [[K7 s. 1068]]' },
    { t: 'In cases requiring general anaesthesia, it should be confirmed that the patient can be ventilated before a muscle relaxant is given.', d: true, n: 'True. Induction is performed with spontaneous ventilation preserved, using IV ketamine, sevoflurane or small incremental doses of propofol or etomidate; ability to ventilate with a patent airway is confirmed before NMB. [[K7 s. 1069]]' }
  ]
};

const KL06D_NAV = [
  ['nakil-hazir', 'Lung transplant preparation'],
  ['nakil-sonra', 'Transplant physiology'],
  ['ozofagus-hazir', 'Preparation for oesophageal surgery'],
  ['ozofajektomi', 'Oesophagectomy'],
  ['mediasten-tani', 'Mediastinal mass'],
  ['mediasten-yonetim', '6-step management'],
  ['p1', 'Part I'],
  ['p2', 'Part II'],
  ['ozet', 'Summary']
];

function kl06dSekil(ad, baslik, cap, foot) {
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl06d_${ad}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/06d'] = {
  grup: 'dersler',
  eyebrow: 'Clinical · Chapter 6 · Lesson 06d',
  baslik: 'Lung transplantation, oesophageal surgery and mediastinal mass',
  lede: 'How is induction managed for lung transplantation in end-stage respiratory disease, which reflexes change in the denervated graft, why does transhiatal oesophagectomy cause sudden hypotension, and how is complete airway collapse prevented in a patient with a mediastinal mass?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${KL06D_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl06d-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl06d-nakil-hazir"><h2>Lung transplantation: indications, preparation and induction</h2>
<p class="intro">Lung transplantation is performed for end-stage parenchymal disease or pulmonary hypertension; like all solid organ transplants, it is limited not by recipients but by the availability of suitable organs. [[K7 s. 1061]]</p>
${kl06dSekil('nakil_akis', 'Induction in lung transplantation: protective ventilation, right heart and PFO', 'Select a condition to follow the protective ventilation targets, the effect of hypercarbia on the pulmonary arterioles and right heart, and right-to-left shunting across a PFO on the TOE four-chamber view. [[K7 s. 1062]]', 'Schematic of the TOE mid-oesophageal four-chamber view: RA at top left, RV below it; LA and LV on the right. [[K7 s. 1062]]')}
<p>Transplant candidates are functionally limited by dyspnoea and have a poor prognosis; the indications for transplantation vary with the primary disease. [[K7 s. 1061]] Patients typically have dyspnoea at rest or with minimal exertion, resting hypoxaemia with increasing oxygen requirement (<code>PaO₂ &lt; 50 mmHg</code>) and, very commonly, progressive <code>CO₂</code> retention. [[K7 s. 1061]] Some patients come to surgery ventilator-dependent or supported by extracorporeal membrane oxygenation (ECMO). [[K7 s. 1061]]</p>

<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Group</th><th>Indications for isolated lung transplantation</th></tr></thead><tbody>
<tr><td>Listed separately</td><td>Cystic fibrosis, bronchiectasis [[K7 s. 1061]]</td></tr>
<tr><td>Obstructive</td><td>Chronic obstructive pulmonary disease (COPD), α1-antitrypsin deficiency, pulmonary lymphangiomatosis [[K7 s. 1061]]</td></tr>
<tr><td>Restrictive</td><td>Idiopathic pulmonary fibrosis [[K7 s. 1061]]</td></tr>
<tr><td>Vascular</td><td>Primary pulmonary hypertension [[K7 s. 1061]]</td></tr>
</tbody></table></div>

<h3>Preoperative preparation and timing</h3>
<ul><li><b>Team coordination.</b> Effective coordination between the organ retrieval team and the transplant team shortens graft ischaemic time and avoids unnecessarily prolonged anaesthesia before transplantation. [[K7 s. 1062]]</li>
<li><b>Fasting and aspiration.</b> Because procedures are performed urgently, patients may have had only a short preoperative fast; a clear antacid, an H₂ blocker or metoclopramide should be considered. [[K7 s. 1062]]</li>
<li><b>Immunosuppression and premedication.</b> Oral ciclosporin may be given preoperatively; other immunosuppressants and antibiotics are given after induction, before surgical incision. [[K7 s. 1062]] Premedication is usually given only in the operating theatre, while the patient is under direct observation and monitoring. [[K7 s. 1062]]</li></ul>

<h3>Intraoperative monitoring, induction and maintenance</h3>
<p>Strict asepsis is mandatory for invasive monitoring procedures. [[K7 s. 1062]] Because awake patients may be unable to lie flat, central venous access can be obtained only after induction of anaesthesia. [[K7 s. 1062]] Patients with a patent foramen ovale (PFO) are at risk of paradoxical embolism because of high right atrial pressures; transoesophageal echocardiography (TOE) assesses right ventricular function, interatrial septal integrity and pulmonary venous flow after anastomosis. [[K7 s. 1062]] <a href="#/dersler/klinik/04b">Fundamentals of perioperative TOE →</a></p>
<p>At induction, sudden falls in blood pressure are avoided by using ketamine, etomidate, an opioid or a combination of these; a neuromuscular blocking agent is given to facilitate laryngoscopy. [[K7 s. 1062]] For maintenance, permissive hypercapnia and lung-protective ventilation are used: the inspired O₂ concentration is adjusted to keep <code>SaO₂ &gt; 92%</code>, and tidal volumes are kept <code>&lt; 6 mL/kg</code> with pressure-controlled ventilation. [[K7 s. 1062]] Inhalational agents are given as tolerated for anaesthesia and possible lung-protective effects. [[K7 s. 1062]] However, because hypercarbia and acidosis can cause pulmonary vasoconstriction and acute right heart failure, haemodynamic support with inotropes may be needed. [[K7 s. 1062]]</p>
</section>

<section class="wrap blk ders-sec" id="kl06d-nakil-sonra"><h2>Single lung transplantation, denervation physiology and postoperative course</h2>
<p class="intro">In single lung transplantation, the need for mechanical circulatory support is determined by the patient's response to collapse of one lung and clamping of its pulmonary artery; after graft anastomosis, interruption of three anatomical pathways during transplantation alters physiology. [[K7 s. 1063–1064]]</p>
${kl06dSekil('greft', 'Hilum in single lung transplantation: 3 anastomoses, the CPB/ECMO decision and the 3 divided systems', 'Select a tab to see the anastomoses, the CPB/ECMO decision and the consequences of division of nerves, lymphatics and the bronchial circulation. [[K7 s. 1063–1064]]')}
<p>The decision to use cardiopulmonary bypass (CPB) or ECMO during single lung transplantation is based on the patient's response to collapse of the lung to be replaced and clamping of its pulmonary artery, and on institutional practice. [[K7 s. 1063]] <a href="#/dersler/klinik/04a">Cardiopulmonary bypass and its physiological effects →</a> Persistent arterial hypoxaemia (<code>SpO₂ &lt; 88%</code>) or right heart failure may necessitate starting CPB; milrinone can be used for inotropic support and inhaled nitric oxide (NO) to dilate the pulmonary vascular bed. [[K7 s. 1063]] ECMO is increasingly preferred over CPB to provide support when needed. [[K7 s. 1063]]</p>
<p>After the recipient lung is removed, the donor lung's pulmonary artery, the left atrial cuff with the pulmonary veins, and the bronchus are anastomosed; once the bronchial suture line is complete it is inspected with flexible bronchoscopy. [[K7 s. 1063]] Heart–lung transplantation, by contrast, is performed through a median sternotomy with CPB. [[K7 s. 1063]]</p>
<p>After the anastomoses, ventilation of both lungs is restarted; peak inspiratory pressures should be kept at the lowest level compatible with good expansion, and inspired oxygen as close to the concentration in room air as possible while maintaining <code>PaO₂ &gt; 60 mmHg</code>. [[K7 s. 1063]] If CPB has been used, the patient is weaned from CPB; pulmonary vasodilators, inhaled NO and inotropes may be needed, and TOE assesses right or left ventricular dysfunction and pulmonary vascular flow. [[K7 s. 1063]]</p>

<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Divided structure</th><th>Physiological consequence</th><th>Anaesthetic and intensive care implication</th></tr></thead><tbody>
<tr><td>Innervation</td><td>Breathing pattern and hypoxic pulmonary vasoconstriction (HPV) remain normal; the cough reflex below the carina is lost [[K7 s. 1063–1064]]</td><td>Bronchial hyperreactivity is seen in some patients [[K7 s. 1063]]</td></tr>
<tr><td>Lymphatic drainage</td><td>Extravascular lung water increases and the graft becomes prone to pulmonary oedema [[K7 s. 1064]]</td><td>Fluid overload must be strictly avoided [[K7 s. 1064]]</td></tr>
<tr><td>Bronchial circulation</td><td>The bronchial suture line becomes prone to ischaemic dehiscence [[K7 s. 1064]]</td><td>Use the lowest adequate airway pressure and monitor the suture line by bronchoscopy [[K7 s. 1063–1064]]</td></tr>
</tbody></table></div>

<h3>Postoperative management and complications</h3>
<ul><li><b>Early extubation and analgesia.</b> Patients are extubated as early as possible; if coagulation tests are normal, a thoracic epidural catheter may be used for postoperative analgesia. [[K7 s. 1064]]</li>
<li><b>Acute graft dysfunction.</b> Deterioration of lung function may result from acute rejection or reperfusion injury and sometimes requires temporary ECMO. [[K7 s. 1064]]</li>
<li><b>Distinguishing infection from rejection.</b> Frequent bronchoscopy with transbronchial biopsy and lavage is needed to distinguish rejection from infection; common pathogens are nosocomial Gram-negative bacteria, cytomegalovirus, <i>Candida</i>, <i>Aspergillus</i> and <i>Pneumocystis jirovecii</i>. [[K7 s. 1064]]</li>
<li><b>Surgical nerve injury and systemic problems.</b> Besides renal and hepatic dysfunction, injuries to the phrenic, vagus and left recurrent laryngeal nerves may occur. [[K7 s. 1064]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="kl06d-ozofagus-hazir"><h2>Oesophageal surgery: indications, aspiration and comorbidities</h2>
<p class="intro">Whatever the procedure, the main anaesthetic concern common to all patients with oesophageal disease is the risk of pulmonary aspiration. [[K7 s. 1065]]</p>
${kl06dSekil('ozofagus_risk', 'Oesophageal disease, aspiration pathway and airway risk on a sagittal section', 'Select tumour, reflux, achalasia/Zenker or bougie passage to follow the stricture, the route by which regurgitated material reaches the trachea, and the tube–bougie relationship. [[K7 s. 1064–1066]]')}
<div class="cols"><div class="card"><h4>Indications and procedures</h4><ul>
<li><b>Tumours.</b> Most are squamous cell carcinomas; adenocarcinoma is less common and benign tumours (leiomyomas) are rare; most tumours are in the distal oesophagus. [[K7 s. 1064]] Treatment may be palliative or curative. [[K7 s. 1064]]</li>
<li><b>Gastro-oesophageal reflux disease (GORD).</b> Surgery is performed when there is oesophagitis or stricture resistant to medical treatment, recurrent pulmonary aspiration, or Barrett’s oesophagus (columnar epithelium). [[K7 s. 1065]] Nissen, Belsey, Hill or Collis–Nissen procedures are done by a thoracic or abdominal approach, often laparoscopically. [[K7 s. 1065]]</li>
<li><b>Motility disorders.</b> Most are isolated achalasia and systemic sclerosis (scleroderma), a generalised collagen–vascular disease; cricopharyngeal muscle dysfunction is associated with neurogenic or myogenic disorders and often produces Zenker’s diverticulum. [[K7 s. 1065]]</li>
<li><b>Procedures.</b> These include simple endoscopy, oesophageal dilatation, cervical or open/thoracoscopic distal oesophagomyotomy, stent insertion/removal, and open or minimally invasive oesophagectomy. [[K7 s. 1064]]</li></ul></div>
<div class="card"><h4>Aspiration, comorbidity and airway</h4><ul>
<li><b>Clinical findings.</b> Because of obstruction, impaired motility or abnormal sphincter function, patients report dysphagia, heartburn, regurgitation, cough or wheeze when lying flat; if chronic aspiration causes pulmonary fibrosis, exertional dyspnoea becomes prominent. [[K7 s. 1065]]</li>
<li><b>Systemic assessment.</b> In malignancy, anaemia and weight loss are seen; because a history of smoking and alcohol is common in oesophageal cancer, COPD, coronary artery disease and liver dysfunction should be sought. [[K7 s. 1065]] In scleroderma, renal, cardiac and pulmonary involvement in particular is assessed; Raynaud phenomenon is common. [[K7 s. 1065]]</li>
<li><b>Induction and tube.</b> In patients with reflux, one or more of preoperative metoclopramide, an H₂-receptor blocker, sodium citrate or a proton pump inhibitor is considered, and rapid sequence induction is used. [[K7 s. 1065]] A double-lumen tube is needed for thoracoscopy or thoracotomy. [[K7 s. 1065]] <a href="#/dersler/klinik/06a">Choosing a double-lumen tube →</a></li>
<li><b>Oesophageal bougie.</b> The anaesthetist may be asked to advance a large-diameter bougie during surgery; great care must be taken to avoid pharyngeal or oesophageal injury. [[K7 s. 1065–1066]]</li></ul></div></div>
</section>

<section class="wrap blk ders-sec" id="kl06d-ozofajektomi"><h2>Transhiatal and thoracic oesophagectomy and colonic interposition</h2>
<p class="intro">Depending on the surgical approach, oesophagectomy carries the risk of direct compression impeding cardiac filling, vagal stimulation and, in long reconstructions, graft ischaemia, and therefore requires close invasive monitoring. [[K7 s. 1066]]</p>
${kl06dSekil('ozofajektomi', 'Oesophagectomy routes, cardiac compression in blunt dissection, colonic interposition and fluids', 'Follow step by step the surgical routes, the collapse of the arterial pressure waveform when the surgeon\'s hand presses on the heart, perfusion of the colonic graft, and the relationship between fluid volume and adverse outcome. [[K7 s. 1064–1066]]')}
<p>Oesophagectomy can be performed by three routes: transhiatal (upper abdominal and left cervical incisions), transthoracic (posterolateral thoracotomy, abdominal and left cervical incisions), or minimally invasive with a combination of thoracoscopy and laparoscopy. [[K7 s. 1064, 1066]] After resection, the stomach is pulled up into the thorax or oesophageal function is replaced by a segment of colon (colonic interposition). [[K7 s. 1064–1065]]</p>
<ul><li><b>Arterial pressure and transhiatal compression.</b> Direct arterial pressure monitoring is indicated. [[K7 s. 1066]] In transhiatal (blunt) oesophagectomy, substernal and diaphragmatic retractors can impair cardiac function; moreover, during blind blunt dissection through the posterior mediastinum the surgeon's hand can transiently impede cardiac filling, causing profound hypotension and marked vagal stimulation. [[K7 s. 1066]]</li>
<li><b>Colonic interposition.</b> A pedicled graft is formed from the colon and passed through the posterior mediastinum to the neck; in this long procedure, adequate blood pressure, cardiac output and haemoglobin concentration must be maintained for graft viability. [[K7 s. 1066]] Progressive metabolic acidosis may be a sign of graft ischaemia. [[K7 s. 1066]]</li>
<li><b>Fluids and postoperative care.</b> Both excessive and inadequate fluid administration worsen outcome; goal-directed fluid therapy using haemodynamic measurements such as stroke volume variation may be useful. [[K7 s. 1066]] In the postoperative period, lung-protective ventilation and multimodal perioperative analgesia should be applied. [[K7 s. 1066]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="kl06d-mediasten-tani"><h2>Case: Mediastinal mass, airway compression and SVC syndrome</h2>
<p class="intro">In anterior mediastinal masses, the absence of preoperative dyspnoea does not exclude fatal airway collapse and cardiovascular collapse that may develop after induction of anaesthesia. [[K7 s. 1067]]</p>

<div class="card kl06d-vaka"><h4>Case discussion · Mediastinal adenopathy</h4><p>A <b>9-year-old boy</b> with mediastinal lymphadenopathy on chest radiograph presents for cervical lymph node biopsy. [[K7 s. 1066]] The highest-priority preoperative assessment is to look for airway involvement: proximal tracheal compression may cause dyspnoea and distal compression a non-productive cough; asymptomatic compression is also common and may be seen only as tracheal deviation. [[K7 s. 1066–1067]]</p></div>

${kl06dSekil('mediasten_anatomi', 'Anterior mediastinal mass and the structures under compression', 'Schematic drawing. Tap the numbered points to see the structures compressed by the mass and the risks at induction. [[K7 s. 1066–1067]]', 'Schematic medical illustration of an anterior section; the points mark the critical structures under compression.')}

<p>Chest CT provides very valuable information on the presence, site and severity of airway compression; flow–volume loops detect mild obstruction and reveal its site and functional significance. [[K7 s. 1067]] <a href="#/dersler/fizyoloji/13">Spirometry and flow–volume loops →</a> The absence of preoperative dyspnoea does not reduce the risk of severe intraoperative respiratory compromise, because the point of obstruction is typically distal to the tip of the endotracheal tube, and loss of spontaneous ventilation can precipitate complete airway obstruction. [[K7 s. 1067]]</p>

<h3>Superior vena cava (SVC) syndrome and biopsy strategy</h3>
<p>SVC syndrome develops when an enlarging mediastinal mass compresses the superior vena cava in particular and adjacent structures; lymphomas are the most common cause, though primary pulmonary or mediastinal neoplasms may also be responsible. [[K7 s. 1067]] Caval compression causes venous engorgement and oedema of the head, neck and arms; direct mechanical compression and mucosal oedema severely impair tracheal airflow, and patients prefer to stay upright because lying down worsens the obstruction. [[K7 s. 1067]] Obstructed venous return from the upper body, direct mechanical compression of the heart and, in malignancies, pericardial invasion markedly reduce cardiac output; an echocardiogram is useful to assess cardiac function and pericardial effusion. [[K7 s. 1067]]</p>

<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Clinical situation</th><th>Priority approach</th><th>Rationale</th></tr></thead><tbody>
<tr><td>Peripherally accessible lymph node (cervical / scalene)</td><td>Biopsy under local anaesthesia [[K7 s. 1068]]</td><td>It is the safest route, since general anaesthesia can cause collapse even in an asymptomatic patient [[K7 s. 1068]]</td></tr>
<tr><td>Marked airway compression or SVC syndrome</td><td>Empirical corticosteroid before tissue diagnosis (cancer is the most common cause); radiotherapy / chemotherapy may be considered [[K7 s. 1068]]</td><td>Once compression and SVC signs are relieved, the patient can be operated on safely under general anaesthesia [[K7 s. 1068]]</td></tr>
<tr><td>No symptoms, but patient is young / uncooperative or unresponsive to treatment</td><td>Carefully planned general anaesthesia [[K7 s. 1068]]</td><td>Used when essential for diagnosis and there is no airway/SVC risk, or when there has been no response to empirical treatment [[K7 s. 1068]]</td></tr>
</tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl06d-mediasten-yonetim"><h2>General anaesthesia for a patient with a mediastinal mass in 6 steps</h2>
<p class="intro">If general anaesthesia is unavoidable in the presence of airway obstruction or SVC syndrome, every stage is planned to preserve spontaneous breathing and venous return. [[K7 s. 1068–1069]]</p>
${kl06dSekil('mediasten_yonetim', '6 steps in managing a patient with a mediastinal mass: tracheal compression, pleural pressure and venous return', 'At each step, follow how the mass compresses the trachea and SVC, how coughing and positive pressure increase obstruction, and how the spiral-reinforced tube bypasses the compressed segment. [[K7 s. 1068–1069]]')}
<ol><li><b>Premedication and transport.</b> If any drug is given, it should be only an anticholinergic; the patient is taken to the operating theatre in a semi-upright position with supplemental oxygen. [[K7 s. 1068]]</li>
<li><b>Monitoring and vascular access.</b> An arterial catheter is useful in addition to standard monitors, but in young patients it should be placed after induction; because venous drainage from the upper body is unreliable, at least one large-bore IV cannula is placed in a lower limb. [[K7 s. 1068]]</li>
<li><b>Airway management.</b> Difficulty with ventilation and intubation should be anticipated; in a cooperative patient, awake intubation with a spiral-reinforced tracheal tube after preoxygenation may be the safest option, and a flexible bronchoscope shows the site and degree of compression. [[K7 s. 1068]] Coughing or straining can precipitate complete obstruction by increasing compression of the intrathoracic trachea as pleural pressure becomes positive; advancing the spiral-reinforced tube beyond the area of compression can resolve this, while in uncooperative patients inhalational induction with sevoflurane is needed. [[K7 s. 1068]]</li>
<li><b>Induction.</b> The aim is a smooth induction that preserves spontaneous breathing and haemodynamic stability; before giving a neuromuscular blocking agent, it should be confirmed that the patient can be ventilated with a patent airway. [[K7 s. 1069]] With 100% oxygen, one of three techniques is used: intravenous ketamine, which provides greater haemodynamic stability in patients with low cardiac output; inhalational induction with a volatile agent (usually sevoflurane); or small, incremental doses of propofol or etomidate. [[K7 s. 1069]] Positive pressure ventilation can precipitate severe hypotension; fluid loading before induction may partly compensate for reduced ventricular filling due to caval obstruction. [[K7 s. 1069]]</li>
<li><b>Maintenance.</b> The anaesthetic technique is adapted to the patient's haemodynamic status; after intubation, neuromuscular blockade is used to prevent coughing and straining. [[K7 s. 1069]]</li>
<li><b>Extubation.</b> At the end of the procedure, the patient should remain intubated until resolution of the airway obstruction is confirmed by flexible bronchoscopy or by an air leak around the tube when the tracheal cuff is deflated. [[K7 s. 1069]]</li></ol>
</section>

<section class="wrap blk ders-sec" id="kl06d-p1"><h2>Part I · Multiple true–false</h2>
<p>Evaluate each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="kl06d-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl06d-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl06d-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl06d-p2"><h2>Part II · SOE 3 · Clinical anaesthesia</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>A 9-year-old boy with mediastinal lymphadenopathy on chest radiograph is being assessed for cervical lymph node biopsy. [[K7 s. 1066–1067]] What is your preoperative approach for this patient, and, if general anaesthesia is unavoidable, your management plan from induction to extubation?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>I would ask about signs of proximal (dyspnoea) and distal (non-productive cough) compression and, even without symptoms, look for occult tracheal narrowing with chest CT and flow–volume loops; if there are signs of SVC syndrome, I would request an echocardiogram for pericardial effusion and cardiac output. [[K7 s. 1066–1067]]</li>
<li>As the safest route, I would recommend cervical or scalene lymph node biopsy under local anaesthesia; if there is marked airway compression or SVC syndrome, I would discuss relieving symptoms with empirical corticosteroids (or radiotherapy/chemotherapy) before tissue diagnosis. [[K7 s. 1068]]</li>
<li>If general anaesthesia is needed, I would give no sedative premedication (only an anticholinergic may be considered) and take the patient to theatre in a semi-upright position with supplemental oxygen; because upper-body drainage is unreliable, I would place a large-bore IV in a lower limb, and in a small child I would insert the arterial line after induction. [[K7 s. 1068]]</li>
<li>I would induce with 100% oxygen, preserving spontaneous breathing, using sevoflurane, intravenous ketamine or small incremental doses of propofol or etomidate; to reduce hypotension due to caval obstruction I would give a fluid load before induction, and confirm that I can ventilate before giving a neuromuscular blocking agent. [[K7 s. 1069]]</li>
<li>Under flexible bronchoscopic guidance, I would place a spiral-reinforced tracheal tube beyond the area of compression, and at the end of the procedure I would leave the patient intubated until patency is seen on flexible bronchoscopy or an air leak around the tube is seen when the cuff is deflated. [[K7 s. 1068–1069]]</li></ol>
<div class="note"><b>Draw / Explain.</b> Draw a schematic of the relationship of an anterior mediastinal mass to the SVC, distal trachea/carina, right ventricular outflow tract and pericardium; explain step by step why positive pleural pressure and neuromuscular blockade lead to complete obstruction distal to the tube tip, and why the spiral-reinforced tube must be advanced beyond the compression. [[K7 s. 1067–1069]]</div>
<h3>Further questions</h3><ul><li>Why can sudden obstruction develop at induction in a patient with a mediastinal mass who has no preoperative dyspnoea?</li><li>How do loss of the cough reflex below the carina and division of lymphatic drainage after lung transplantation affect care?</li><li>What would you do if sudden hypotension develops during transhiatal oesophagectomy while the surgeon's hand is working in the posterior mediastinum?</li></ul></section>

<section class="wrap blk ders-sec" id="kl06d-ozet"><h2>Summary</h2><ul class="ozet">
<li>In lung transplantation, induction is performed with ketamine, etomidate or an opioid; permissive hypercapnia, PCV with VT &lt; 6 mL/kg and SaO₂ &gt; 92% are targeted, and hypercarbia and acidosis can cause right heart failure. [[K7 s. 1062]]</li>
<li>In the transplanted lung, neural innervation, lymphatic drainage and bronchial circulation are divided: the cough reflex below the carina is lost, HPV remains normal, fluid overload is avoided, and the bronchial suture line is checked by bronchoscopy. [[K7 s. 1063–1064]]</li>
<li>In oesophageal surgery the common concern is aspiration; in transhiatal blunt dissection, cardiac compression and vagal stimulation are watched for, and in colonic interposition, progressive metabolic acidosis, a sign of graft ischaemia. [[K7 s. 1065–1066]]</li>
<li>In a mediastinal mass, even asymptomatic compression can progress to complete obstruction with induction; biopsy under local anaesthesia or empirical corticosteroid therapy is preferred if possible, and for general anaesthesia a lower-limb IV, spontaneous ventilation and a spiral-reinforced tube passed beyond the compression are essential. [[K7 s. 1067–1069]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="06d"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/klinik/06c">← Bronchopleural fistula, tracheal resection, VATS and diagnostic thoracic procedures</a><a href="#/dersler/klinik/07a">Next: Effects of inhalational and intravenous anaesthetics on cerebral physiology →</a></nav></section>`
};
