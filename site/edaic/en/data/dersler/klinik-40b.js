VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl40b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['skt', 'Sacrococcygeal teratoma'],
    ['cpam', 'CPAM / CCAM'],
    ['fizyoloji', 'Fetal physiology and pain'],
    ['acik', 'Open fetal surgery'],
    ['exit', 'EXIT procedure'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/40b'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 40 · Lesson 40b · Miller supplement',
    baslik: 'Sacrococcygeal teratoma, CPAM, direct fetal anaesthesia, open fetal surgery and the EXIT procedure',
    lede: `Open fetal surgery and intrapartum EXIT interventions require deep uterine relaxation and preservation of uteroplacental perfusion while the fetus receives direct analgesia, neuromuscular blockade and, if needed, intravenous resuscitation. ${K8('495, 503, 505')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl40b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl40b-skt">
  <h2>Sacrococcygeal teratoma (SCT) and maternal mirror syndrome</h2>
  <p class="intro">Sacrococcygeal teratoma (SCT) is a congenital tumour that, when large and fast-growing, creates a low-resistance arteriovenous shunt and can cause high-output cardiac failure and hydrops fetalis in the fetus. ${K8(495)}</p>

  <h3>How do you recognise the Altman type on a section?</h3>
  <ul>
    <li><b>Type I.</b> Most of the mass is seen outside the body in the sacrococcygeal region. A small component may remain in front of the sacrum. ${K8('495')}</li>
    <li><b>Type II.</b> A significant intrapelvic extension accompanies the externally visible tumour. The appearance of the external mass alone does not show the full extent of the tumour. ${K8('495')}</li>
    <li><b>Type III.</b> An external component is still present. However, the dominant part of the tumour lies within the pelvis and extends upwards into the abdomen. ${K8('495')}</li>
    <li><b>Type IV.</b> The tumour is entirely presacral. No mass is visible externally. It is not considered suitable for fetal resection. ${K8('495')}</li>
  </ul>
  ${sekil('skt', 'Relationship of the sacrococcygeal teratoma to the sacrum and coccyx', `Compare the four locations on the same sagittal section. Movement within the vessel is schematic. The classification depends on how much of the mass lies inside and how much lies outside the pelvis. ${K8('495')}`)}

  <p>SCT occurs in about 1 in 15,000–40,000 live births; it is usually detected on the second-trimester ultrasound, can grow rapidly at &gt;150 cm³/week to volumes of 1000 cm³ or more, and perinatal mortality ranges from 16% to 63% in series. ${K8(495)} Because of the risks of preterm delivery, intrapartum dystocia, tumour rupture/haemorrhage and urinary obstruction, caesarean section is often required. ${K8(495)} A tumour volume/fetal weight ratio of &gt;0.1 cm³/g before 24 weeks, and diagnosis at &lt;30 weeks or rapid growth (&lt;7% survival) are poor prognostic indicators; these fetuses may benefit from intrauterine intervention. ${K8(495)}</p>

  <div class="cols">
    <div class="card">
      <h3>Treatment and fetal vascular access</h3>
      <ul>
        <li><strong>Minimally invasive fetal intervention (1980–2013, n=34):</strong> Mean gestational age at delivery was 29.7 ± 4.0 weeks and survival was 44%; if hydrops was already present, survival fell to 30%. ${K8(495)}</li>
        <li><strong>Vascular and interstitial ablation:</strong> Targeting the feeding vessels (63.6%) was associated with higher survival than interstitial ablation (40.9%), which can cause tumour necrosis and haemorrhage. ${K8(495)}</li>
        <li><strong>Open resection:</strong> Type I tumours are suitable for fetal intervention, whereas completely presacral Type IV is not; because of the high risk of fetal haemorrhage, an intraoperative fetal IV catheter is placed in the hand, leg (saphenous vein) or umbilical cord vein. ${K8('495–496')}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Maternal mirror syndrome</h3>
      <ul>
        <li>This severe form of pre-eclampsia occurs with fetal hydrops. The maternal circulatory changes mirror those in the hydropic fetus. ${K8(495)}</li>
        <li>Hypertension, peripheral oedema and pulmonary oedema associated with a hyperdynamic state develop; in contrast, platelet count and liver enzymes typically remain within normal limits. ${K8(495)}</li>
        <li>It does not resolve immediately with correction of the fetal pathophysiology, can cause life-threatening maternal complications and in most cases requires delivery. ${K8(495)}</li>
      </ul>
    </div>
  </div>

  <h3>Turning an imaging finding into a clinical decision</h3>
  <p>The size of the mass on ultrasound, its growth rate on serial measurements and its relationship to the sacrum answer different questions. Fetal MRI helps to determine how far the externally visible mass extends into the pelvis and to assess the Altman type. ${K8('495')}</p>
  <p>A large tumour can draw progressively more blood into a low-resistance vascular bed. The heart compensates for the shunt by increasing cardiac output. Fetal hydrops, polyhydramnios and placental enlargement may accompany the cardiac failure. Rupture and bleeding of the rapidly growing mass is a second mechanism that can compromise the circulation. ${K8('495')}</p>
  <p>The volume/weight ratio and growth rate complement the anatomical classification. For example, in an externally accessible Type I lesion, the location may be favourable for surgery. Even so, early diagnosis, accelerating growth and the presence of hydrops are each considered separately in prognostic counselling. There are no definitive criteria that identify the patients who will benefit most from intervention or the optimal gestational age. ${K8('495')}</p>
  <h3>How should ablation results be interpreted?</h3>
  <p>Radiofrequency ablation, embolisation, thermocoagulation of the mass or feeding vessel, and cyst drainage have been tried for intrauterine treatment. The aim is to treat the tumour in utero and prevent hydrops. The overall benefit of these techniques is uncertain. ${K8('495')}</p>
  <p>In the review of 34 cases from 1980–2013, only six of the 20 fetuses with pre-existing hydrops survived. In a separate evaluation comparing techniques, interstitial ablation was applied to 22 fetuses and vascular ablation to 11. The explanation put forward for the difference between the groups is that haemorrhage can develop after necrosis in tumour tissue. ${K8('495')}</p>
  <p>In open excision, blood loss can begin suddenly. The team therefore plans how to secure fetal vascular access before a transfusion requirement arises. In the operation described in the book, a temporary tourniquet is placed on the left leg to prepare for saphenous vein catheterisation. Compatible blood, crystalloid or any necessary resuscitation drug can be given rapidly through this access. ${K8('495–496')}</p>
</section>

<section class="wrap blk ders-sec" id="kl40b-cpam">
  <h2>Congenital pulmonary airway malformation (CPAM / CCAM)</h2>
  <p class="intro">CPAM (historically CCAM) is a non-functioning cystic or solid lung lesion, most often confined to a single lobe and typically benign, which as it enlarges can cause pulmonary hypoplasia and hydrops fetalis through compression of the great vessels and heart. ${K8(496)}</p>

  <ul>
    <li><b>Small lesion.</b> It may shrink in the third trimester. After birth, options are surgical excision or observation. ${K8('496')}</li>
    <li><b>Dominant large cyst.</b> Draining its fluid into the amniotic cavity can relieve the mass effect. Definitive resection can then be left until after birth. ${K8('497')}</li>
    <li><b>Solid mass.</b> If there is no compartment that a shunt can drain, open fetal lobectomy may be considered. Another option is resection under placental support when mediastinal compression persists close to delivery. ${K8('498')}</li>
  </ul>
  ${sekil('cpam', 'Which two spaces does a thoracoamniotic shunt connect?', `Schematic section of drainage in a macrocystic lesion. In a large pleural effusion, the inner end lies in the pleural fluid. ${K8('497')}`)}

  <p>The differential diagnosis of CPAM, which occurs in about 1 in 25,000–35,000 live births, includes bronchopulmonary sequestration, bronchogenic cyst, congenital lobar emphysema, neurogenic cyst, peripheral bronchial atresia and CDH. ${K8(496)} Prenatal ultrasound divides lesions into macrocystic (&gt;5 mm cysts) and microcystic (&lt;5 mm, solid/echogenic); prognosis depends on lesion size and growth rate more than on histological type. ${K8(496)} The CVR (CPAM volume ratio) is calculated as <code>(length × height × width × 0.52) / fetal head circumference</code>: a CVR &lt;0.56 has a 100% negative predictive value for an adverse postnatal outcome, whereas a CVR &gt;0.56 has a 33% positive predictive value and a CVR &gt;1.6 indicates a high risk of hydrops. ${K8(496)}</p>

  <div class="tbl-wrap">
    <table class="tbl">
      <thead><tr><th>Stocker type</th><th>Site and frequency</th><th>Max. cyst</th><th>Involvement and features</th><th>Association with malignancy</th></tr></thead>
      <tbody>
        <tr><td><strong>Type 0</strong></td><td>Tracheobronchial (1–3%)</td><td>0.5 cm</td><td>All lobes · acinar dysplasia · mucous cells and cartilage present, no skeletal muscle</td><td>None ${K8(496)}</td></tr>
        <tr><td><strong>Type 1</strong></td><td>Bronchial/bronchiolar (&gt;65%)</td><td>10.0 cm</td><td>95% single lobe · large cyst · mucous cells 33%, cartilage 5–10%, no skeletal muscle</td><td>Bronchioloalveolar carcinoma ${K8(496)}</td></tr>
        <tr><td><strong>Type 2</strong></td><td>Bronchiolar (10–15%)</td><td>2.5 cm</td><td>Usually one lobe · small cysts · skeletal muscle 5%, no mucous cells or cartilage</td><td>None ${K8(496)}</td></tr>
        <tr><td><strong>Type 3</strong></td><td>Bronchiolar/alveolar (5–8%)</td><td>1.5 cm</td><td>Whole lobe/lung · hyperplasia/solid adenomatoid · no mucous cells, cartilage or skeletal muscle</td><td>None ${K8(496)}</td></tr>
        <tr><td><strong>Type 4</strong></td><td>Distal acinar (10–15%)</td><td>7.0 cm</td><td>Usually one lobe · cartilage rare, no mucous cells or skeletal muscle</td><td>Pleuropulmonary blastoma ${K8(496)}</td></tr>
      </tbody>
    </table>
  </div>

  <ul>
    <li><strong>Hydrops and steroids:</strong> In fetuses with CPAM and hydrops, survival without intervention is &lt;5%; maternal betamethasone may improve survival in high-risk cases. ${K8(497)}</li>
    <li><strong>Thoracoamniotic shunt:</strong> For a large macrocystic CPAM or fetal chylothorax/pleural effusion, a shunt is placed with IM analgesia/paralysis given to the fetus; a 55 ± 21% reduction in lesion volume, 83% resolution of hydrops and 68% overall neonatal survival (59% in hydrothorax) have been reported; non-communicating cysts, shunt migration, bleeding, preterm prelabour rupture of membranes and chorioamnionitis are the main problems. ${K8(497)}</li>
    <li><strong>Open fetal lobectomy and EXIT:</strong> In solid/mixed lesions unsuitable for shunting, 30-day survival after open lobectomy in fetuses with hydrops has been reported as 50–60%; with persistent mediastinal compression, EXIT-resection can be performed (9/9 successful in a series with CVR 1.9–3.6). ${K8(498)}</li>
  </ul>

  <p>The Stocker classification is based on the airway level from which the lesion is thought to arise. Type 0 lies at the tracheobronchial end and Type 4 at the distal acinar end. On pathological examination, the thickness of the muscle layer, mucous cells, cartilage and the presence of skeletal muscle, as well as the size of the cyst, contribute to distinguishing the types. ${K8(496)}</p>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Stocker type</th><th>Muscle layer in the cyst wall</th></tr></thead><tbody>
    <tr><td>Type 0</td><td>100–500 µm ${K8(496)}</td></tr>
    <tr><td>Type 1</td><td>100–300 µm ${K8(496)}</td></tr>
    <tr><td>Type 2</td><td>50–100 µm ${K8(496)}</td></tr>
    <tr><td>Type 3</td><td>0–50 µm ${K8(496)}</td></tr>
    <tr><td>Type 4</td><td>25–100 µm ${K8(496)}</td></tr>
  </tbody></table></div>
  <p>In the earlier CCAM nomenclature, large-cystic, small-cystic and solid adenomatoid lesions are classified as Type I, II and III respectively. The micro/macrocystic distinction used in prenatal ultrasound, in contrast, is based on the visible cyst diameter. When discussing a shunt, the presence of a dominant fluid-filled compartment is important alongside the histological classification. ${K8('496–498')}</p>
  <h3>What question does a volume measurement answer?</h3>
  <p>On ultrasound, a large fluid-containing cyst is easily recognised, whereas tissue made up of many small cysts may look solid. Two lesions of the same pathological type may have different clinical courses. A lesion that stays small does not have the same effect on lung growth as a mass that occupies an increasingly large part of the thorax. ${K8('496')}</p>
  <p>For the CVR, three perpendicular dimensions are measured in centimetres. Multiplying their product by 0.52 gives the approximate ellipsoid volume. Dividing by head circumference allows comparison of what the same volume means for fetuses of different sizes. ${K8('496')}</p>
  <p>The two thresholds belong to two different outcomes. The first study examined adverse postnatal outcomes in 71 fetuses. A ratio above 0.56 does not by itself mean that an adverse outcome is certain. The other threshold, 1.6, is related to the risk of developing hydrops. ${K8('496')}</p>
  <p>In a separate series of 24 fetuses with a CVR above 1.6, the coexistence of an abnormal echocardiogram with hydrops was particularly important. This association helped to predict mortality and the need for fetal intervention. The volume measurement is thus supplemented by the response of the heart to compression. ${K8('496')}</p>
  <h3>How is the success of a shunt monitored?</h3>
  <p>The outcomes of 75 fetuses who had a shunt placed for a macrocystic lung lesion or pleural effusion were evaluated using separate criteria. Shrinkage of the cystic mass was reported as volume, and reduction of pleural fluid as complete or partial resolution. The effusion disappeared completely in 29% and regressed partially in 71%. ${K8('497')}</p>
  <p>In this series, neonatal survival was associated with resolution of hydrops, gestational age at delivery, unilateral effusion and the percentage reduction in mass volume. In the other study, on hydrothorax, shunt replacement was often required. The survival rate of one study cannot be applied directly to the patient group of the other. ${K8('497')}</p>
  <p>A shunt drains a single space. If there is no communication between the cysts, one cyst may empty while the others remain. Displacement and catheter malfunction may also explain a persisting mass effect. After the procedure, attention is paid not only to cyst diameter but also to hydrops, signs of bleeding, the state of the membranes and the risk of infection. ${K8('497')}</p>
  <p>In chylothorax, fluid accumulates around the lung. Draining a large effusion can relieve ongoing lung compression and hydrops. In cases that have developed hydrops, gestational age and the nature of the lesion require early delivery and fetal therapy to be considered together. ${K8('497')}</p>
  <p>In a fetus with hydrops and a solid lesion unsuitable for shunting, removing the mass by thoracotomy makes room for the remaining lung to grow. Hydrops may regress. Open resection carries a risk of major fetal haemorrhage and may require intrauterine resuscitation. In the nine EXIT-resection cases at the end of gestation, however, the procedures were completed without significant operative complications. ${K8('498')}</p>
</section>

<section class="wrap blk ders-sec" id="kl40b-fizyoloji">
  <h2>Counselling, fetal physiology and direct fetal anaesthesia</h2>
  <p class="intro">In fetal surgery two patients are managed at once; maternal safety is the primary focus and maternal physiological changes are taken into account as summarised in the previous lesson (<a href="#/dersler/klinik/18e">Chapter 18e</a>). ${K8('498–499')}</p>

  <ul>
    <li><b>Volume.</b> In the second trimester there are about 110–160 mL of blood for each kilogram of fetal weight. After mid-gestation, the total volume can also be estimated from gestational age. ${K8('499')}</li>
    <li><b>Oxygen carriage.</b> Initially the main carrier is HbF. The switch to adult haemoglobin synthesis begins at about 32 weeks and proceeds gradually. ${K8('499')}</li>
    <li><b>Circulatory reserve.</b> The fetus has a limited capacity to increase stroke volume when the heart rate falls. In an operation with a risk of fetal bleeding, the team therefore wants information on both rate and filling. ${K8('499–500')}</li>
  </ul>
  ${sekil('fetal', 'Fetal blood volume as gestational age advances', `The curve shows the equation given for the period after mid-gestation. The result is the total estimated volume in mL. ${K8('499')}`)}

  <p>In non-emergency cases, multidisciplinary and impartial counselling is given to the mother over several days; the natural course of the condition, diagnostic limitations, associated anomalies, medium- to long-term outcomes, the distinction between evidence-based and experimental methods, and the options of expectant management or termination of pregnancy are shared. ${K8(499)} In open fetal surgery, although fertility appears unaffected, it is emphasised that all subsequent pregnancies require caesarean section because of a risk of uterine rupture and dehiscence comparable to or higher than with a classical caesarean incision; partners or support persons are involved but the final decision is the mother's, and preferences for emergency delivery/resuscitation of a fetus at a viable gestational age are discussed beforehand. ${K8(499)} Empathic, realistic information reduces parental anxiety. ${K8(499)}</p>

  <div class="cols">
    <div class="card">
      <h3>Fetal circulation, liver and temperature regulation</h3>
      <ul>
        <li><strong>Cardiac output (425–550 mL/min/kg):</strong> It is the sum of right and left ventricular outputs; because of reduced myofibril density, immature Ca²⁺ regulation (sensitivity to hypocalcaemia), low ventricular compliance (operating close to the top of the Frank-Starling curve) and the filling restriction caused by fluid-filled lungs, it depends mainly on <strong>heart rate</strong>; moderate changes in preload have very little effect on output. ${K8(499)}</li>
        <li><strong>Blood volume and Hb:</strong> 2/3 of the fetoplacental volume is in the placenta (the placenta takes ~40% of the output). In the 2nd trimester the volume is 110–160 mL/kg; after mid-gestation it is <code>11.2 × gestational week − 209.4 (mL)</code>; Hb rises from 11 g/dL at 17 wk to 18 g/dL at term (shift to HbA at 32 wk). The lung epithelium produces &gt;100 mL/kg/day of fluid that flows out through the trachea. ${K8('499–500')}</li>
        <li><strong>Liver and platelets:</strong> Although fetal liver enzymes are immature, drugs are metabolised, and the umbilical circulation provides first-pass metabolism before drug reaches the brain/heart; platelets appear at 5 wk, reach ~150×10⁹/L at the end of the 1st trimester and the adult range at 22 wk. ${K8(500)}</li>
        <li><strong>Temperature and intraoperative monitoring:</strong> The fetus cannot generate heat by thermogenesis; because hypothermia causes <strong>bradycardia</strong> in the human fetus, the mother is warmed with a forced-air warmer and intrauterine irrigation is done with warmed fluid. ${K8(500)} Intraoperative ultrasound is used to monitor FHR, contractility, filling, the ductus arteriosus and umbilical artery flow (loss/reversal of diastolic flow is a sign of fetal distress); in sheep models, pulse oximeter desaturation with cord compression was detected before bradycardia. ${K8(500)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Pain perception, direct fetal drugs and neurotoxicity</h3>
      <ul>
        <li><strong>Neurodevelopmental timeline:</strong> The pituitary-adrenal and sympathoadrenal stress response begins at 16–18 wk (but it is mediated by the spinal cord/brainstem/basal ganglia; a fall in stress hormones is not absolute proof of adequate analgesia). Cutaneous nerve endings for pressure and temperature appear at 6–10 wk, nociceptors at 10–17 wk, and cortex-independent withdrawal reflexes can be seen at 19 wk. Thalamic fibres reach the visual subplate at 20–22 wk, the visual cortex at 23–27, the somatosensory cortex at 24–30 and the auditory cortical plate at 26–28 wk; cortical EEG is detected in 2% of the recording time at 24 wk and 80% at 34 wk (conscious pain is unlikely before 24 wk). ${K8('500–501')}</li>
        <li><strong>Direct fetal anaesthesia:</strong> To block the stress response and movement, <strong>fentanyl 10–20 µg/kg</strong> IM + prophylactic <strong>atropine 20 µg/kg</strong> IM + a muscle relaxant (<strong>rocuronium</strong> 2.5 mg/kg IM or 1.0 mg/kg via the umbilical vein; <strong>vecuronium</strong> 0.25 mg/kg IM or 0.1 mg/kg IV; onset 2–5 min, duration 1–2 h) are generally given in a single injection into the fetus, under ultrasound guidance or direct vision. ${K8(501)}</li>
        <li><strong>Volatile transfer and neurotoxicity:</strong> After about 10 min of general anaesthesia at caesarean section the isoflurane F/M ratio is ~0.7, and that of N₂O is 0.83 at 3 min; in animal experiments &gt;2 MAC could reduce uterine perfusion by up to 30% by lowering maternal cardiac output, high desflurane can cause moderate-to-severe fetal LV dysfunction, and high sevoflurane can cause epileptiform EEG/seizures. ${K8(501)} The 2016 FDA warning draws attention to prolonged/repeated GA at &lt;3 years of age or in the 3rd trimester; no harm has been demonstrated after brief exposure, and general anaesthesia at caesarean section has not been linked to learning disability at 5 years of age (a registry, NCT02591745, has been established to follow these outcomes). ${K8('501–502')}</li>
      </ul>
    </div>
  </div>

  <div class="tbl-wrap">
    <table class="tbl">
      <thead><tr><th>Coagulation test (Table 63.6)</th><th>19–23 wk</th><th>24–29 wk</th><th>30–38 wk</th><th>Term neonate</th></tr></thead>
      <tbody>
        <tr><td><strong>PT (s)</strong></td><td>32.5 (19–45)</td><td>32.2 (19–44)</td><td>22.6 (16–30)</td><td>16.7 (12–24) ${K8(500)}</td></tr>
        <tr><td><strong>PT (INR)</strong></td><td>6.4 (1.7–11.1)</td><td>6.2 (2.1–10.6)</td><td>3.0 (1.5–5.0)</td><td>1.7 (0.9–2.7) ${K8(500)}</td></tr>
        <tr><td><strong>aPTT (s)</strong></td><td>169 (83–250)</td><td>154.0 (87–210)</td><td>104.8 (76–128)</td><td>44.3 (35–52) ${K8(500)}</td></tr>
        <tr><td><strong>TCT (s)</strong></td><td>34.2 (24–44)</td><td>26.2 (24–28)</td><td>21.4 (17–23)</td><td>20.4 (15–25) ${K8(500)}</td></tr>
      </tbody>
    </table>
  </div>
  <p>Clotting factors are synthesised independently of the maternal circulation and do not cross the placenta; although their levels rise with gestational age, clot formation in response to tissue damage is reduced compared with adults throughout gestation and during the first 6 months of life. ${K8(500)}</p>

  <h3>The consent discussion for two patients</h3>
  <p>The anaesthetist assesses the mother's history, examination and the physiological changes of pregnancy. With the team, they discuss whether the risk the mother will take is acceptable for the expected benefit of the fetal intervention. The surgeon, the sonographer and the maternal-fetal medicine specialist also take an active part in planning. ${K8('499')}</p>
  <p>At regular team meetings, nursing requirements, theatre equipment, staffing and subsequent care are also discussed. A genetic counsellor and a social worker can support the family. Palliative care, ethics consultation or spiritual support may be requested as needed. Each team member explains their own area and knows the general plan relayed by the other team members. ${K8('499')}</p>
  <p>The mother is not told only what will happen on the day of surgery. The discussion also covers how the rest of the pregnancy will be monitored, the timing and mode of delivery, the extent of neonatal care and future pregnancies. The family is given concrete information on known outcomes, uncertainties and the expected course if no procedure is performed. ${K8('499')}</p>
  <p>If the fetus is at a gestational age compatible with life outside the uterus, unexpected fetal distress is discussed separately. If intrauterine treatment fails, the mother's wishes about emergency delivery and neonatal resuscitation are learned beforehand. In a non-urgent procedure, enough time is allowed to reach a decision. The involvement of relatives supports the mother's informed decision. ${K8('499')}</p>
  <h3>What could a change on monitoring come from?</h3>
  <p>A drug given to the mother that changes maternal blood pressure, increased uterine activity and marked maternal hypocapnia can reduce uteroplacental blood flow. On the fetal side, in addition to surgical manipulation, direct pressure on the inferior vena cava, mediastinum or umbilical cord can compromise the circulation. Because the same change in heart rate can have different causes, the mother and fetus are assessed together. ${K8('499–500')}</p>
  <p>In intrauterine transfusion, unexpected fetal movement may cause the needle to injure the umbilical vessel. In twin-to-twin transfusion syndrome, laser applied to superficial placental vessels may affect a vessel important for the fetus's blood supply. Heart rate and circulation are therefore as important in a minor intervention as in open surgery. ${K8('500')}</p>
  <p>In labour, heart rate can be monitored with external Doppler or a scalp electrode. In fetal intervention, echocardiography, pulse oximetry and umbilical artery Doppler answer different questions. During EXIT, a scalp electrode could also be used after the head was delivered. The ultrasound probe guiding the intervention or covering the surgical field may prevent continuous imaging. ${K8('500')}</p>
  <p>Loss or reversal of end-diastolic flow in the umbilical artery is associated with increased perinatal morbidity and mortality. Cardiac filling and contraction and ductus arteriosus flow can be evaluated in the same examination. If a problem is found, it is checked whether the placental connection has been preserved, and any compression on the cord or placenta is relieved. ${K8('500')}</p>
  <p>Which monitor will show decreasing umbilical flow first is not the same in every case. In experimental cord compression, saturation fell first in the lamb fetus. In humans, observations in labour have also reported that heart rate slowed before desaturation. A single normal measurement should therefore not lead to disregarding deterioration on another monitor. ${K8('500')}</p>
  <p>If haemodynamics do not improve, support of maternal pressure, output and uterine relaxation may be necessary. In some cases, a resuscitation drug is given directly to the fetus. If the gestational age is appropriate and it has been planned in advance, delivery and resuscitation outside the uterus come into consideration. ${K8('500')}</p>
  <h3>Temperature, lung fluid and haemostasis</h3>
  <p>The fluid produced by the fetal lung expands the lungs and supports their development. The excess leaving through the trachea is swallowed or joins the amniotic fluid. Fluid-filled lungs also mechanically limit filling of the ventricles. This relationship explains why heart rate is closely monitored when the circulation is compromised. ${K8('499–500')}</p>
  <p>The mother determines the fetus's temperature through the surrounding amniotic fluid and the placental circulation. Induction may lower maternal core temperature. Hysterotomy and exposure of fetal tissues add direct heat loss. In contrast to reports of tachycardia and hypertension with cooling in the sheep fetus, bradycardia predominates in human observations. ${K8('500')}</p>
  <p>In open surgery, monitoring maternal temperature and intrauterine fluid temperature complement each other. In minimally invasive procedures too, forced-air warming can be used to keep the mother normothermic. When the fluid surrounding the fetus is lost, replacing it with warmed fluid is particularly important. ${K8('500')}</p>
  <p>The coagulation values in the table are based on samples taken from the umbilical cord. The first number shows the mean, and the values in brackets show the limits covering 95% of the population studied. The clotting time measured by a given test varies considerably with gestational age. Therefore, when interpreting a fetal result, first look at the appropriate gestational age column. ${K8('500')}</p>
  <h3>Reflex, stress response and analgesia</h3>
  <p>A painful stimulus applied to the skin can be conducted from the peripheral afferent to an interneuron in the spinal cord and from there to a motor neuron. This short pathway produces the withdrawal movement. Conscious perception, in contrast, requires the stimulus to be conducted to the primary sensory cortex and further cortical connections to develop. Observing fetal movement does not by itself indicate a cortical experience of pain. ${K8('500–501')}</p>
  <p>Seeing a fibre reach the cortex and the maturation of a functional network are different findings. Cortical growth, rearrangement of connections and network formation with other central structures take time. On EEG, as gestational age advances, both the proportion of time in which cortical activity is seen and the distinctness of patterns increase. ${K8('501')}</p>
  <p>In premature neonates, giving opioids during surgery can reduce the adrenaline, noradrenaline, glucagon, aldosterone and corticosterone responses, as well as changes in glucose and lactate. In the fetus too, the hormonal response to the intervention is attenuated by opioids. However, adequate analgesia cannot be concluded from a fall in a single hormone level. ${K8('501')}</p>
  <p>The long-term consequences of untreated fetal stress and the exact week at which conscious pain perception begins are not known. The source, also taking into account more than 35 years of experience in neonates and fetuses, recommends giving analgesia for painful fetal interventions. The desired effects include limiting circulatory stress and helping to prevent movement during surgery. ${K8('501')}</p>
  <p>The route of drug administration is related to the target of the intervention. In fetoscopy on the cord or placenta, remifentanil crossing from the mother may provide adequate immobility. In procedures such as shunt placement, fetal cardiac intervention or endoscopic myelomeningocele repair, however, fetal tissue is stimulated directly. In these cases opioid analgesia and, when needed, neuromuscular blockade are planned in addition. ${K8('501–502')}</p>
  <h3>Placental transfer and long-term outcomes</h3>
  <p>The fetal level of a volatile anaesthetic depends on both the concentration given to the mother and the duration of administration. Although the transfer of sevoflurane and desflurane appears similar to that of isoflurane, the source does not report a measured fetal/maternal ratio in the human fetus for these two drugs. The ratios given for isoflurane and nitrous oxide belong to different exposure durations. ${K8('501')}</p>
  <p>At high volatile levels the fetal myocardium may be depressed and acidosis may worsen. The association between high desflurane levels and left ventricular systolic dysfunction rests on retrospective echocardiographic data. Epileptiform EEG and seizures with sevoflurane have been seen in case reports. These findings explain the interest in techniques that provide uterine relaxation while reducing the volatile requirement. ${K8('501')}</p>
  <p>The source of the evidence on the developing brain matters. In animal models, histological changes and memory and learning problems have been reported. In non-human primates, cognitive and behavioural changes were found at 1–2 years of age after repeated sevoflurane exposure in infancy. The size of the effect in the human fetus cannot be inferred from these findings. ${K8('501–502')}</p>
  <p>Two prospective studies of short anaesthesia in humans did not show long-term neurodevelopmental impairment. A retrospective study also found no association between general anaesthesia at caesarean section and learning disability at five years of age. These studies do not give a direct equivalent for repeated or prolonged exposure in fetal surgery. ${K8('502')}</p>
  <p>At the time the source was published, no study had directly compared the neurocognitive outcomes of those who received anaesthesia during fetal surgery. The superiority of a particular general anaesthetic, or that fetal exposure is more harmful than neonatal exposure, had not been demonstrated. That the same children may later receive anaesthesia again makes it difficult to separate the effects in long-term records. ${K8('502')}</p>
</section>

<section class="wrap blk ders-sec" id="kl40b-acik">
  <h2>Perioperative management and tocolysis in open fetal surgery</h2>
  <p class="intro">Open fetal surgery requiring hysterotomy is performed primarily under general anaesthesia; it requires deep uterine relaxation, tight maternal haemodynamic control and fluid restriction (to avoid pulmonary oedema), fetal monitoring and intensive postoperative tocolysis. ${K8('502–505')}</p>

  <ul>
    <li><b>Before induction</b>, record baseline findings for heart rate, systolic function and umbilical flow. ${K8('503')}</li>
    <li><b>During manipulation</b>, if heart rate or contractility deteriorates, check whether the cord and placenta are under compression. ${K8('500')}</li>
    <li><b>On the maternal side</b>, assess blood pressure, cardiac output and uterine relaxation. If necessary, put the fetal resuscitation preparations into action. ${K8('500')}</li>
  </ul>
  ${sekil('acik', 'Cord compression and venous return in open fetal surgery', `The longitudinal vessel section is schematic. Cell movement shows flow direction; there is no speed scale. ${K8('500')}`)}

  <p><strong>Anaesthesia for minimally invasive procedures:</strong> For ultrasound-guided procedures and fetoscopies with 2–5 mm trocars, local anaesthetic infiltration of the abdominal wall (± light sedation) is often sufficient; if maternal immobility is required, cooperation is limited or a mini-laparotomy is needed, a neuraxial block is preferred, and GA is rarely needed (except for MMC requiring exteriorisation, or placental/positional difficulty). ${K8(502)} To prevent maternal pulmonary oedema, excessive-pressure crystalloid irrigation of the amniotic cavity is avoided; a maternal remifentanil infusion (0.1 µg/kg/min) reduces fetal movement better than diazepam in fetoscopy but does not guarantee immobility in direct fetal interventions. ${K8(502)} Before all invasive procedures, labelled syringes containing weight-based doses of atropine (20 µg/kg) and adrenaline (10 µg/kg) are passed to the surgical field under sterile conditions, and at gestational ages when life outside the uterus is possible, emergency caesarean delivery is prepared for refractory bradycardia. ${K8(502)} In open fetal surgery, a full perioperative package is applied: ${K8('502–505')}</p>

  <ul>
    <li><strong>Preoperative preparation (Box 63.2):</strong> A non-particulate antacid, preoperative rectal indometacin, an epidural catheter for postoperative analgesia (with a test dose), cross-matched maternal blood and fetal blood (O-negative, CMV-negative, irradiated, leucodepleted, cross-matched with the mother), and fetal resuscitation drugs in the sterile field (atropine 20 µg/kg, adrenaline 10 µg/kg, crystalloid 10 mL/kg) are prepared. ${K8('503')}</li>
    <li><strong>Induction and haemodynamics:</strong> Left uterine displacement, 3 min of preoxygenation, rapid-sequence induction, FiO₂ &gt;50%, ETCO₂ 28–32 mmHg, wide-bore IV + arterial line (if there is no arterial line, one maternal arm is left accessible for unexpected instability), lower-limb compression devices, maternal warming and fluid restriction (&lt;2 L; some teams use &lt;500 mL, but there is no proven benefit of severe restriction). ${K8('503–504')} SBP is kept within ±10% of baseline and MAP &gt;65 mmHg (phenylephrine can be used although it may cause small shifts in fetal acid-base balance; ephedrine and/or glycopyrronium bromide preserve maternal heart rate and output). ${K8('503–504')}</li>
    <li><strong>Uterine relaxation options:</strong> Before hysterotomy, end-tidal volatile <strong>≥2 MAC</strong> (up to 3 MAC), or <strong>1.0–1.5 MAC</strong> volatile + IV propofol and remifentanil to reduce fetal LV dysfunction/seizure risk (in a sheep experiment fetal propofol levels are markedly lower than maternal; remifentanil has similar kinetics in pregnancy and crosses the placenta easily); for additional relaxation, an IV glyceryl trinitrate bolus (50–200 µg) or infusion; in the presence of MH risk, the option reported for EXIT is neuraxial + IV GTN (up to 20 µg/kg/min). ${K8('503–504')}</li>
    <li><strong>Hysterotomy, emergency delivery and closure:</strong> A stapler with absorbable lactomer staples is used away from the placenta (prevents bleeding in the relaxed uterus and fixes the membranes to the endometrium); warmed crystalloid irrigation and intrauterine temperature monitoring are carried out. ${K8(504)} When there is a high risk of fetal bleeding, a fetal IV line (or, in an emergency, the umbilical vein from the field) is used; if there is no response at <strong>4 minutes</strong> in maternal collapse, emergency delivery is performed. ${K8(504)} At the start of closure, an IV <strong>MgSO₄ loading dose of 4–6 g</strong> is given over 20 min, followed by a <strong>1–2 g/h infusion</strong> (~24 h). The volatile anaesthetic is stopped and the epidural is used (neuromuscular monitoring is essential because of prolongation of maternal NMB by MgSO₄). ${K8('503–505')}</li>
    <li><strong>Postoperative tocolysis, analgesia and follow-up:</strong> Continuous uterine monitoring for 2–3 days and FHR monitoring, with duration determined by gestational age and fetal status; indometacin, nifedipine and terbutaline may be required, and in those receiving indometacin periodic fetal echo is performed to look for early closure of the ductus arteriosus; in Europe the oxytocin antagonist atosiban is used with fewer maternal side effects (not used in the USA). ${K8(505)} After minimally invasive procedures, oral opioid/paracetamol is given, and after open surgery low-dose epidural or IV PCA for 1–2 days (inadequate pain control can increase oxytocin and trigger preterm labour; opioids can reduce FHR variability). ${K8(505)} The patient stays close to the centre for the first few weeks, steroids may be needed for lung maturation, and delivery is usually planned by caesarean section at 37 weeks. ${K8(505)}</li>
  </ul>

  <h3>How does the plan change when moving from fetoscopy to hysterotomy?</h3>
  <p>An opioid or benzodiazepine added to local infiltration can reduce the mother's pain and anxiety. Placental transfer may also reduce fetal movement. However, in an intervention in which the needle must stay fixed in the cord or the catheter in the thorax, it is not assumed that movement will be abolished completely. The need for a direct fetal muscle relaxant is judged by this feature of the procedure. ${K8('502')}</p>
  <p>Displacement of the transfusion needle or thoracic catheter can cause trauma, bleeding or umbilical circulatory compromise. Giving an opioid directly to the fetus for a painful procedure may also be needed during general anaesthesia, when the volatile anaesthetic crosses the placenta. When analgesia and immobility are planned, the team decides beforehand which drug will achieve each aim. ${K8('502')}</p>
  <p>Resuscitation syringes transferred to the sterile field carry the drug name and a dose calculated from the estimated fetal weight. Depending on urgency and access, the surgeon can give the drug intramuscularly, intravenously or intracardially under ultrasound guidance. If bradycardia persists despite intrauterine resuscitation, at a viable gestational age the anaesthetist prepares to support emergency maternal general anaesthesia and the neonatal team. ${K8('502')}</p>
  <p>In the open approach, surgical stimulus and the potential for blood loss increase. Direct access to the fetus allows drugs and blood to be given, but may also cause circulatory compromise through manipulation. Simultaneous resuscitation of mother and fetus, and the possibility of emergency delivery when needed, become part of the theatre plan. ${K8('502')}</p>
  <h3>From induction to hysterotomy</h3>
  <p>The maternal examination is completed. In the detailed fetal assessment, associated anomalies are sought, fetal weight is estimated and the position of the placenta is recorded. The estimated weight determines the fetal drug doses that will be prepared beforehand. Echocardiography and cord flow recorded before induction can be compared with findings after changes in position and anaesthesia. ${K8('503')}</p>
  <p>Standard maternal monitors are applied and left uterine displacement is maintained. Antibiotic prophylaxis appropriate for pregnancy, a urinary catheter and venous thromboprophylaxis are also part of the preparation. Wide-bore venous access can be used against possible rapid blood loss. If there is no arterial catheter, one arm should remain accessible even after the surgical drapes are placed. ${K8('503')}</p>
  <p>In the early period after induction of anaesthesia, usual anaesthetic concentrations are used. As surgery and the uterine incision approach, the concentration is increased according to relaxation. When adjusting ventilation, marked hypocapnia is avoided. Monitoring the mother's pressure and heart rate helps to recognise the effect of high volatile levels on maternal output and uteroplacental perfusion. ${K8('503–504')}</p>
  <p>Uterine relaxation is assessed surgically. If contraction persists, the volatile level can be increased or glyceryl trinitrate added. In the approach in which a lower volatile concentration is supplemented with intravenous drugs, the aim is to maintain adequate surgical relaxation while reducing fetal exposure. As long as the uterus stays relaxed, one technique has not been shown to give a better fetal outcome than another. ${K8('504')}</p>
  <p>High-dose glyceryl trinitrate, reported as an alternative to volatile anaesthesia in a patient susceptible to malignant hyperthermia, is an EXIT experience. Because of the risk of maternal pulmonary oedema, it is not appropriate to use the dose in this experience as the usual dose for all open fetal operations. In a patient receiving a tocolytic, the intravenous fluid plan is also assessed together with this risk. ${K8('504')}</p>
  <h3>The open uterus and unexpected bleeding</h3>
  <p>When the uterus is exteriorised, the placental margin is mapped by ultrasound. A small initial incision is made away from the placenta and extended with a stapling device. Fixing the membranes to the endometrium and limiting bleeding at the incision edge are two aims of the same step. Because bleeding can increase rapidly in a relaxed uterus, it is necessary to watch the surgical field and to keep in constant communication with the surgeon. ${K8('504')}</p>
  <p>After hysterotomy, a direct fetal monitor can be applied. In addition to heart rate, ventricular function and umbilical flow are assessed intermittently. If the findings are discordant, cord blood gas sampling is occasionally used. Opioid and muscle relaxant can be given under ultrasound guidance before the uterus is opened, or with the fetus in view after it is opened. ${K8('504')}</p>
  <p>To prevent heat loss, loss of amniotic fluid is replaced with warmed crystalloid. Blood and fluids given into fetal vessels are also warmed. If blood loss is expected during excision of a mass, the preferred approach is fetal intravenous access secured in advance. In an emergency, if there is no peripheral access, the umbilical vein can be catheterised in the surgical field and transfusion given. ${K8('504')}</p>
  <p>In maternal collapse, the rationale for delivery is the mother's circulation. If adequate maternal haemodynamics have not been achieved despite resuscitation by the end of the fourth minute, emergency delivery can ease maternal resuscitation by reducing aortocaval compression. Because of this possibility, the neonatologist and the neonatal resuscitation team must be able to step in immediately when needed. ${K8('504')}</p>
  <h3>Closure and follow-up</h3>
  <p>While the uterus is being closed, magnesium loading is given to continue tocolysis. Once loading is complete, the volatile anaesthetic is markedly reduced or stopped. Anaesthesia can be started through the epidural with a test dose already given, supplemented when needed with intravenous opioid, propofol or a volatile agent. When the mother wakes and haemodynamics and neuromuscular recovery are adequate, the tracheal tube is removed. ${K8('504')}</p>
  <p>The need for tocolysis varies with the size of the intervention. Routine tocolysis is not required after cordocentesis or intrauterine transfusion. Prophylaxis with indometacin may be given before shunt placement or fetoscopy, and an additional postoperative tocolytic is rarely needed in these patients. After open surgery, in contrast, early uterine contractions are common and the magnesium infusion may be continued for about 24 hours or longer. ${K8('504–505')}</p>
  <p>During fetal ultrasound and heart rate monitoring, the possibility of infection, cardiac failure, intracranial haemorrhage, oligohydramnios and fetal loss is assessed. In maternal care, bleeding, wound infection, venous thromboembolism and pain are also monitored. When pulmonary oedema is suspected, a chest radiograph is taken and transfer to intensive care is planned as required. ${K8('505')}</p>
  <p>After open surgery, low-dose local anaesthetic and opioid can be used together in the epidural. Intravenous patient-controlled opioid may be an alternative to the epidural or may be used after the epidural is stopped. Knowing that fetal heart rate variability may decrease in a patient receiving opioid helps in interpreting the monitor. ${K8('505')}</p>
  <p>After the patient is discharged, the safety of the pregnancy and fetal growth are assessed periodically. Staying close to the centre in the first weeks is recommended because premature rupture of membranes, infection, preterm labour and uterine rupture can occur. If labour starts early, emergency caesarean section may be necessary because of the recent hysterotomy. The plan for delivery at 37 weeks is reassessed in light of this possibility. ${K8('505')}</p>
</section>

<section class="wrap blk ders-sec" id="kl40b-exit">
  <h2>Ex utero intrapartum treatment (EXIT) and future directions</h2>
  <p class="intro">The EXIT procedure allows a secure airway to be established, a mass to be resected or a transition to ECMO to be made before delivery, while the fetus continues to be oxygenated by the uteroplacental circulation ("placental bypass"). ${K8('505–507')}</p>


  ${sekil('exit', 'When is the cord clamped during EXIT?', `Assess tracheal tube position and the effect of lung ventilation separately. The branches show two different oxygenation responses. ${K8('506–507')}`)}

  <div class="cols">
    <div class="card">
      <h3>EXIT indications (Table 63.7)</h3>
      <ul>
        <li><strong>Airway compression/obstruction:</strong> Intrinsic (CHAOS, laryngeal atresia/stenosis/web/cyst, tracheal atresia/stenosis), extrinsic (cervical teratoma, cystic hygroma, epulis, goitre, haemangioma, lymphangioma, neuroblastoma), craniofacial malformation and iatrogenic (removal of the FETO balloon in CDH). ${K8(505)}</li>
        <li><strong>Resection / ECMO / Prolonged surgery:</strong> Intrathoracic masses (bronchogenic cyst, sequestration, CPAM, mediastinal mass, chest tumour), cardiopulmonary disorders (aortic stenosis with intact/defective atrial septum or HLHS; ECMO as a bridge in severe CDH) and separation of conjoined twins. ${K8(505)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Fetal monitoring, oxygenation and transition at delivery</h3>
      <ul>
        <li><strong>Preparation and delivery:</strong> A portable EXIT trolley and checklist; sterile ventilation circuit with a manometer, various ETTs/laryngoscopes, rigid/flexible bronchoscopes, calcium/atropine/adrenaline and O-negative blood ready for fetal transfusion. ${K8(506)} Generally only the head and shoulders are delivered (the whole body for a chest intervention); a <strong>pulse oximeter</strong> is placed on the hand, the uterus is irrigated with warmed crystalloid, and cord compression is avoided. ${K8(506)}</li>
        <li><strong>Anaesthesia:</strong> ≥2 MAC volatile or neuraxial + IV GTN (1–10 µg/kg/min; largely metabolised in the placenta, with arterial line + pulmonary oedema monitoring for long infusions) ± remifentanil (0.1–0.3 µg/kg/min); if necessary, IM fentanyl (5–15 µg/kg) or morphine (0.1 mg/kg) + rocuronium (2.5 mg/kg)/vecuronium (0.3 mg/kg) ± atropine (20 µg/kg) is given to the fetus (although fetal serum levels vary markedly). ${K8(506)}</li>
        <li><strong>SpO₂ threshold and transition:</strong> Fetal SpO₂ is <strong>40–70%</strong> before ventilation and should rise to <strong>&gt;90%</strong> with ventilation (ETT placement is confirmed by capnography, and surfactant is given if needed); if it does not improve, <strong>ECMO is started without clamping the cord</strong>. ${K8(507)} At the moment of cord clamping, the volatile is reduced to <strong>0.5 MAC</strong> (can be supplemented with N₂O, propofol/opioid), GTN is stopped, and routine oxytocin (+ additional uterotonic) is given. ${K8(507)}</li>
      </ul>
    </div>
  </div>
  <p><strong>Outcomes, ethical standards and the future:</strong> Because outcomes in new and inexperienced centres tend to be worse than in clinical research centres, the ACOG and AAP bioethics committees recommend comprehensive consent, institutional oversight, a multidisciplinary team and participation in a data network (human trials without evidence from animal models would violate the principle of <em>primum non nocere</em>). ${K8(507)} Potential future treatments under investigation include intrauterine stem cell/gene therapy and <strong>artificial placental units</strong> that support preterm neonates through continuous fluid exchange. ${K8(507)}</p>

  ${sekil('donanim', 'Sterile airway set for EXIT', `Three instruments used in an airway intervention. The ventilation circuit, oxygen source and resuscitation equipment are prepared separately. ${K8(506)}`)}

  <h3>How does the team work while placental support continues?</h3>
  <p>EXIT was first developed so that an occluder placed in the fetal trachea for the treatment of diaphragmatic hernia could be removed in a controlled way at delivery. The indications were later extended to include securing the airway, resection of an intrathoracic mass and establishing circulatory support before delivery. The common requirement of these procedures is that oxygenation can continue through the placenta while the intervention is completed. ${K8('505')}</p>
  <p>An EXIT that ends with intubation may take a few minutes. Removal of a neck mass with tracheostomy, intrathoracic resection or ECMO cannulation may take hours. The team discusses before the operation the steps that could prolong the intervention. Preparing the equipment before entering theatre saves time, especially when delivery is earlier than expected or an emergency procedure is needed. ${K8('506')}</p>
  <p>An air and oxygen source is connected to the sterile fetal ventilation circuit. A manometer is prepared to monitor pressure. Tubes and laryngoscopes of different sizes, as well as rigid and flexible neonatal bronchoscopes, must be accessible. A sterile tourniquet and catheter for venous access, crystalloid for volume replacement and blood suitable for fetal transfusion are parts of the same preparation. ${K8('506')}</p>
  <p>Cross-matched blood for the mother is present in theatre. The uterotonics to be used after delivery and separation of the placenta are prepared in advance. While one team deals with the airway, the mother's haemodynamics and uterine relaxation continue to be monitored. Keeping the placenta attached can support the fetus when maternal perfusion is adequate. ${K8('506')}</p>
  <p>The glyceryl trinitrate bolus reported for EXIT is 100–250 µg and the infusion 1–10 µg/kg/min. Although the drug can cross the placenta, a significant part is metabolised there, so fetal effects may remain limited. In a prolonged infusion, invasive arterial pressure and signs of pulmonary oedema are monitored. Accompanying remifentanil crosses the placenta rapidly and may contribute to fetal immobility. ${K8('506')}</p>
  <p>Even when a direct fetal drug has been given, the concentration of fentanyl measured in cord blood has varied between cases. For muscle relaxants and other drugs too, it may be difficult to estimate the clinical effect from the calculated dose alone. In the period reviewed by the source, there was no prospective clinical comparison establishing the best anaesthetic technique for EXIT. ${K8('506')}</p>
  <p>For an intervention on the head and neck, only the necessary area is delivered. If the thorax or another region has to be reached, the whole body may have to be delivered. In both cases the aim is to maintain the circulation without compressing or needlessly handling the cord. Continuous irrigation with warmed fluid helps maintain fetal temperature and to prevent umbilical vessel spasm. ${K8('506')}</p>
  <p>Before hysterotomy, the basic monitoring is echocardiography and umbilical flow ultrasound. An oximeter placed when the hand is accessible allows comparison of the level before lung ventilation with the response after ventilation starts. Capnography helps to confirm tube position. If needed, surfactant can be given after the tube is placed. ${K8('506–507')}</p>
  <p>The temporary airway must be protected while the neonate is transferred to intensive care for advanced support. On the maternal side, the aim is now to contract the uterus and reduce blood loss. When uterine tone is adequate and the mother is haemodynamically stable, epidural analgesia can be started. Extubation is performed after the mother is fully awake. ${K8('507')}</p>
  <h3>By what criteria are outcomes evaluated?</h3>
  <p>The assessment of a successful fetal intervention does not end in theatre. Prematurity can contribute to long-term morbidity through respiratory distress syndrome, necrotising enterocolitis and intraventricular haemorrhage. Preventing early labour and the care of the preterm neonate are as important as developing the surgical technique. ${K8('507')}</p>
  <p>Results may differ outside the patient-selection criteria of experienced research centres, or in new centres that perform few procedures. In the transition from an innovative intervention to a randomised trial and from there to standard care, both fetal gains and the morbidity the mother takes on must be measured. Maternal rights, access to care and the option of termination of pregnancy are the ethical dimensions of the consent process. ${K8('507')}</p>
  <p>Many anaesthetic practices rest on animal studies and descriptive clinical series. In comparative studies, the stability of the maternal and fetal circulation, uterine tone and placental perfusion should be examined together. The level of anaesthesia that limits the stress response as well as providing immobility, neurodevelopmental outcomes, appropriate patient selection, the timing of the intervention and team training are open areas of research. ${K8('507')}</p>
</section>

<section class="wrap blk ders-sec" id="kl40b-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">3 five-item true–false questions on SCT, CPAM, fetal physiology, open fetal surgery and the EXIT procedure.</p>
  <div data-viz="mtf" data-q="kl40b-1"></div>
  <div data-viz="mtf" data-q="kl40b-2"></div>
  <div data-viz="mtf" data-q="kl40b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl40b-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>An EXIT procedure is planned for a case with severe airway compression due to a fetal cervical teratoma at 36 weeks of gestation. It is anticipated that the head and shoulders will be delivered, direct laryngoscopy and rigid bronchoscopy performed and, if necessary, a transition to ECMO made. Summarise the maternal anaesthesia, fetal analgesia and monitoring, and the change in management at the moment of cord clamping.</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Preoperative and team preparation:</strong> Multidisciplinary planning, a preoperative epidural catheter, cross-matched maternal blood and O-negative CMV-negative irradiated fetal blood, a sterile EXIT airway/ventilation set and weight-based fetal resuscitation drugs (atropine 20 µg/kg, adrenaline 10 µg/kg, calcium) are prepared. ${K8('503, 506')}</li>
    <li><strong>Maternal anaesthesia and deep uterine relaxation:</strong> LUD, FiO₂ &gt;50% after RSI, ETCO₂ 28–32 mmHg, fluid restriction (&lt;2 L) and MAP &gt;65 mmHg are achieved; for prolonged uterine relaxation, ≥2 MAC volatile (or 1–1.5 MAC + propofol/remifentanil ± IV GTN bolus/infusion) is used. ${K8('503–506')}</li>
    <li><strong>Direct fetal anaesthesia and monitoring:</strong> IM fentanyl (5–15 µg/kg) or morphine (0.1 mg/kg), rocuronium (2.5 mg/kg) / vecuronium (0.3 mg/kg) ± atropine (20 µg/kg) can be given to the fetus; after the head and shoulders are delivered, a pulse oximeter is placed on the hand and warmed crystalloid irrigation is continued. ${K8(506)}</li>
    <li><strong>Airway success and the ECMO decision:</strong> Fetal SpO₂ is 40–70% before ventilation; after intubation and capnographic confirmation, SpO₂ should rise to &gt;90%. If SpO₂ does not rise despite proper intubation, ECMO is started before the umbilical cord is clamped. ${K8(507)}</li>
    <li><strong>Cord clamping and post-delivery transition:</strong> When the cord is clamped, the volatile is immediately reduced to 0.5 MAC, GTN is stopped, and routine oxytocin and, if needed, additional uterotonics are given; once haemodynamics and uterine tone are secured, the epidural is started and the mother is extubated awake. ${K8(507)}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> On the EXIT timeline, use arrows to show the period of deep relaxation with high MAC/GTN before hysterotomy, the SpO₂ transition from 40–70% to &gt;90%, and the abrupt change in anaesthetic/uterotonic at the moment of cord clamping. ${K8('506–507')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> The examiner may ask the following: (1) How would you achieve uterine relaxation during EXIT in a pregnant patient at risk of malignant hyperthermia? ${K8('504, 506')} (2) If maternal cardiac arrest develops in open fetal surgery, what is the threshold for emergency delivery? ${K8(504)} (3) Why is periodic fetal echo needed in patients receiving indometacin tocolysis? ${K8(505)}</div>
</section>

<section class="wrap blk ders-sec" id="kl40b-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>In SCT, Type I is suitable for intervention and Type IV is not; in one series survival was 63.6% with feeding-vessel ablation and 40.9% with interstitial ablation, and fetal hydrops can trigger mirror syndrome, which threatens the mother's life and in which platelets/liver enzymes are generally normal. ${K8(495)}</li>
    <li>In CPAM, in the series of 71 fetuses, the negative predictive value of a CVR &lt;0.56 for an adverse postnatal outcome is 100%, and &gt;1.6 carries a high risk of hydrops; once hydrops develops, survival without intervention is &lt;5%. In the mixed series with shunting, neonatal survival was 68%. ${K8('496–497')}</li>
    <li>Fetal cardiac output is rate-dependent (425–550 mL/min/kg); because the fetus cannot generate heat by thermogenesis, hypothermia causes bradycardia; although conscious pain perception is unlikely before 24 wk, IM fentanyl (10–20 µg/kg), atropine (20 µg/kg) and a muscle relaxant are given. ${K8('499–501')}</li>
    <li>In open fetal surgery, uterine relaxation is achieved with ≥2 MAC (or 1–1.5 MAC + propofol/remifentanil ± GTN); in maternal collapse, emergency delivery is performed if adequate circulation is not achieved by the end of minute 4, and at closure MgSO₄ 4–6 g loading → 1–2 g/h infusion is given. ${K8('503–504')}</li>
    <li>In the EXIT procedure, if fetal SpO₂ cannot rise from 40–70% to &gt;90% with ventilation, ECMO is started without clamping the cord; at the moment the cord is clamped the volatile is reduced to 0.5 MAC, GTN is stopped and oxytocin is given. ${K8(507)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="40b"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/40a">← Principles of fetal surgery, minimally invasive interventions (FIGS-IT) and fetoscopic surgery (TTTS, FETO, myelomeningocele)</a>
    <a href="#/dersler/klinik/41a">Next: Ethical principles in anaesthesia care, decision-making capacity, informed consent/refusal and disclosure of medical error →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl40b-1'] = soru(
    1,
    'Which of the following are true about sacrococcygeal teratoma (SCT), maternal mirror syndrome and CPAM?',
    'K8 C2 B63 · SCT and CPAM',
    [
      {
        t: 'Altman Type IV sacrococcygeal teratomas are entirely presacral and are therefore not considered suitable for in utero fetal resection.',
        d: true,
        n: 'True. Type I tumours are suitable for intervention because of their external location, whereas completely internal/presacral Type IV is not considered suitable for fetal resection [[K8 C2 s. 495]].'
      },
      {
        t: 'In maternal mirror syndrome, the mother\'s hypertension and pulmonary oedema resolve immediately once the fetal pathophysiology is corrected in utero.',
        d: false,
        n: 'False. Mirror syndrome does not normally resolve immediately with fetal correction, can cause life-threatening maternal complications and in most cases requires delivery [[K8 C2 s. 495]].'
      },
      {
        t: 'In the series examining 71 fetuses with CPAM, a CVR below 0.56 had a 100% negative predictive value for an adverse postnatal outcome.',
        d: true,
        n: 'True. In the series of 71 fetuses, a CVR below 0.56 predicted the absence of adverse postnatal outcomes (100% NPV). A CVR above 1.6 is associated with a high risk of hydrops [[K8 C2 s. 496]].'
      },
      {
        t: 'Stocker Type 1 CPAM is the most common subtype and is associated with the risk of developing bronchioloalveolar carcinoma.',
        d: true,
        n: 'True. According to Table 63.5, Type 1 is the most common type with a frequency of >65% (max. 10 cm cyst) and carries a risk of bronchioloalveolar carcinoma; Type 4 is associated with pleuropulmonary blastoma [[K8 C2 s. 496]].'
      },
      {
        t: 'In CPAM cases that have developed hydrops fetalis, survival without intrauterine intervention is above 50%.',
        d: false,
        n: 'False. When hydrops is present, survival without intervention is <5%. Early delivery or fetal therapy is considered according to gestational age and the lesion [[K8 C2 s. 497]].'
      }
    ]
  );

  VERI.sorular['kl40b-2'] = soru(
    2,
    'Which of the following are true about fetal physiology, the development of pain perception and direct fetal anaesthesia?',
    'K8 C2 B63 · Fetal physiology and anaesthesia',
    [
      {
        t: 'Fetal cardiac output depends mainly on changes in preload and is minimally affected by changes in heart rate.',
        d: false,
        n: 'False. Because the fetal myocardium is poorly compliant and operates close to the top of the Frank-Starling curve, the effect of preload changes is minimal; fetal cardiac output (425–550 mL/min/kg) depends mainly on heart rate [[K8 C2 s. 499]].'
      },
      {
        t: 'Clotting factors in the maternal circulation readily cross the placenta and provide adult-level coagulation in the fetus.',
        d: false,
        n: 'False. Fetal clotting factors are synthesised independently of the mother, do not cross the placenta and their levels increase with gestational age [[K8 C2 s. 500]].'
      },
      {
        t: 'Because thalamocortical fibres reach the somatosensory cortex at 24–30 weeks, conscious fetal pain perception is unlikely before 24 weeks of gestation.',
        d: true,
        n: 'True. The stress response at 16–18 weeks is mediated by the spinal cord/brainstem; thalamocortical connections are completed at 24–30 weeks, and cortical activity is seen in only 2% of EEG recording time at 24 weeks [[K8 C2 s. 500–501]].'
      },
      {
        t: 'In fetal interventions involving painful stimuli, prophylactic IM atropine 20 µg/kg can be given together with IM fentanyl to reduce the fetal bradycardia that the opioid may cause.',
        d: true,
        n: 'True. Prophylactic IM atropine 20 µg/kg can be added in a single injection to IM fentanyl (10–20 µg/kg) and a muscle relaxant (e.g. rocuronium 2.5 mg/kg) [[K8 C2 s. 501]].'
      },
      {
        t: 'Because the fetus can produce heat through thermogenesis, maternal hypothermia in open surgery does not affect fetal heart rate.',
        d: false,
        n: 'False. The fetus cannot regulate temperature or produce heat by thermogenesis; in humans, maternal/fetal hypothermia is associated with fetal bradycardia [[K8 C2 s. 500]].'
      }
    ]
  );

  VERI.sorular['kl40b-3'] = soru(
    3,
    'Which of the following statements are true about the management of open fetal surgery and the EXIT procedure?',
    'K8 C2 B63 · Open surgery and EXIT',
    [
      {
        t: 'In open fetal surgery, a magnesium sulphate loading dose started during uterine closure can potentiate and prolong maternal non-depolarising neuromuscular blockade.',
        d: true,
        n: 'True. Because IV MgSO₄ (4–6 g loading → 1–2 g/h) potentiates NMB, neuromuscular monitoring is required before extubation [[K8 C2 s. 504]].'
      },
      {
        t: 'In open fetal surgery, indometacin used for tocolysis can cause early closure of the ductus arteriosus and therefore requires periodic fetal echocardiographic checks.',
        d: true,
        n: 'True. Because indometacin can cause premature closure of the ductus arteriosus, serial fetal echocardiography is essential [[K8 C2 s. 505]].'
      },
      {
        t: 'In a pregnant patient susceptible to malignant hyperthermia, neuraxial anaesthesia with IV glyceryl trinitrate can be used for the EXIT procedure instead of a high dose of volatile anaesthetic.',
        d: true,
        n: 'True. When volatiles are contraindicated, IV glyceryl trinitrate with a neuraxial technique (generally 1–10 µg/kg/min; up to 20 µg/kg/min in a reported case of MH susceptibility) has been used successfully, but the mother must be monitored for pulmonary oedema [[K8 C2 s. 504, 506]].'
      },
      {
        t: 'In the EXIT procedure, after fetal lung ventilation begins, the target for fetal pulse oximetry is kept in the 40–70% range.',
        d: false,
        n: 'False. 40–70% is the normal fetal SpO₂ before ventilation; the target after ventilation is >90%, and if this cannot be achieved, ECMO is started without clamping the cord [[K8 C2 s. 507]].'
      },
      {
        t: 'In the EXIT procedure, after the baby is delivered and the umbilical cord is clamped, the volatile anaesthetic concentration is maintained at 2.5 MAC to maintain uterine atony.',
        d: false,
        n: 'False. After cord clamping, the volatile is reduced to ~0.5 MAC, GTN is stopped and oxytocin is given so that the uterus contracts and maternal bleeding is prevented [[K8 C2 s. 507]].'
      }
    ]
  );
})();
