(function () {
  'use strict';

  VERI.sorular = VERI.sorular || {};

  function sekil(id, baslik, ekstra) {
    const ic = Array.isArray(ekstra)
      ? `<p class="viz-alt-metin">${baslik}:</p><ul>${ekstra.map((m) => `<li>${m}</li>`).join('')}</ul>`
      : `<p class="viz-alt-metin">${ekstra || baslik}</p>`;
    return `<div class="viz"><div class="viz-baslik">${baslik}</div><div data-viz="${id}">${ic}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  }

  SAYFALAR['dersler/klinik/18c'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 18 · Lesson 18c',
    baslik: 'Anaesthesia for caesarean section: regional and general anaesthesia, and emergency caesarean section',
    lede: 'Indications for caesarean delivery, choice between regional and general anaesthesia, left uterine displacement, T4 neuraxial block, the obstetric difficult airway algorithm and management of emergency caesarean delivery.',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">
  <a href="#/dersler/klinik/18c" data-scroll="kl18c-endikasyon">Indications and choice</a>
  <a href="#/dersler/klinik/18c" data-scroll="kl18c-rejyonal">Regional anaesthesia (T4)</a>
  <a href="#/dersler/klinik/18c" data-scroll="kl18c-genel">General anaesthesia and airway</a>
  <a href="#/dersler/klinik/18c" data-scroll="kl18c-uygulama">The 10-step GA technique</a>
  <a href="#/dersler/klinik/18c" data-scroll="kl18c-acil">Emergency caesarean</a>
  <a href="#/dersler/klinik/18c" data-scroll="kl18c-p1">Part I</a>
  <a href="#/dersler/klinik/18c" data-scroll="kl18c-p2">Part II</a>
  <a href="#/dersler/klinik/18c" data-scroll="kl18c-ozet">Summary</a>
</nav>

<section class="wrap blk ders-sec" id="kl18c-endikasyon">
  <h2>Indications for caesarean delivery and choice of anaesthetic technique</h2>
  <p class="intro">The choice of anaesthesia for caesarean delivery depends on the urgency of surgery, the indication, the preference of the patient and obstetrician, and the experience of the anaesthetist; in elective cases regional techniques have a clear advantage over general anaesthesia.</p>

  <p>The main indications for caesarean delivery are summarised in Table 41–4; even within the same country, caesarean rates can differ up to twofold between institutions, and in the United States the rate ranges from <code>15%–35%</code> depending on the hospital, while in some countries it is much higher [[K7 s. 1624–1625]]. Most elective caesarean deliveries are performed under spinal anaesthesia, because general anaesthesia is associated with a higher risk of maternal morbidity and mortality, more marked haemodynamic fluctuation during induction, and the need for additional analgesia during recovery [[K7 s. 1624]]. Although general anaesthesia offers complete control of the airway and ventilation with a very rapid and reliable onset, the physiological response to induction and intubation is of particular concern in coexisting hypertensive disorders of pregnancy [[K7 s. 1626]].</p>

  <p>Deaths related to general anaesthesia usually result from airway problems such as failed intubation, failed ventilation and aspiration pneumonitis [[K7 s. 1624]]. However, most studies reporting a higher risk with general anaesthesia were conducted before video laryngoscopy and other advanced airway techniques became widespread [[K7 s. 1624]]. Deaths related to regional anaesthesia, on the other hand, are generally associated with excessive dermatomal spread of the block or local anaesthetic toxicity [[K7 s. 1624]].</p>

  <table class="tablo kl18c-tablo">
    <thead>
      <tr>
        <th>Main group (Table 41–4)</th>
        <th>Subcategories</th>
        <th>Anaesthetic implication</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Labour unsafe for mother/fetus</td>
        <td>Risk of uterine rupture (previous classical caesarean, extensive myomectomy/reconstruction) and risk of haemorrhage (central/partial placenta praevia, abruption, previous vaginal reconstruction) [[K7 s. 1624–1625]]</td>
        <td>Placenta praevia, abruption and uterine rupture are causes of massive haemorrhage in emergency caesarean delivery; severe hypovolaemia can make a regional technique problematic [[K7 s. 1634]]</td>
      </tr>
      <tr>
        <td>Dystocia</td>
        <td>Abnormal fetopelvic relationships, fetopelvic disproportion, transverse/oblique lie, breech presentation and dysfunctional uterine activity [[K7 s. 1625]]</td>
        <td>In the USA most elective caesarean deliveries are performed under spinal anaesthesia [[K7 s. 1624]]</td>
      </tr>
      <tr>
        <td>Need for immediate / emergency delivery</td>
        <td>Fetal distress, umbilical cord prolapse with fetal bradycardia, maternal haemorrhage, genital herpes with ruptured membranes, imminent maternal death [[K7 s. 1625]]</td>
        <td>If immediate delivery is not essential, epidural or spinal anaesthesia may be appropriate; the urgency is clarified with the obstetrician [[K7 s. 1634–1635]]</td>
      </tr>
    </tbody>
  </table>

  <div class="card">
    <p><strong>Advantages of regional techniques and critical time thresholds:</strong></p>
    <ul>
      <li><strong>Four main regional advantages:</strong> Less exposure of the neonate to depressant drugs, a lower risk of maternal aspiration, the mother remaining awake to witness the birth, and the possibility of using spinal opioids for postoperative analgesia [[K7 s. 1625]].</li>
      <li><strong>Spinal vs continuous epidural:</strong> A continuous epidural allows continuous control over the sensory level; a single-injection spinal has a faster and more predictable onset, produces a denser and more complete block, and, because of its low dose, carries no risk of serious systemic toxicity [[K7 s. 1625]].</li>
      <li><strong>Universal preparation and time limits:</strong> Even when a regional block is chosen, one must be ready to convert to general anaesthesia at any moment, and a non-particulate antacid should be given within <code>30 minutes</code> before the anticipated surgery [[K7 s. 1625–1626]]. With general anaesthesia, drug-related fetal depression is generally clinically insignificant if delivery occurs within <code>10 minutes</code> of induction; however, regardless of the type of anaesthesia, infants delivered <code>&gt;3 minutes</code> after uterine incision have lower Apgar scores and pH values [[K7 s. 1626]].</li>
    </ul>
  </div>

  ${sekil('kl18c_secim', 'Delivery time thresholds: induction-to-delivery and uterine incision-to-delivery', [
    'Table 41–4 groups the indications into three categories: unsafe labour, dystocia and the need for emergency delivery.',
    'Regional techniques reduce aspiration risk and fetal drug exposure. Spinal anaesthesia produces a dense block with rapid onset, and epidural anaesthesia can be titrated.',
    'With general anaesthesia the induction-to-delivery interval should be kept ≤10 min; if uterine incision-to-delivery is >3 min, pH falls with all techniques.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18c-rejyonal">
  <h2>Regional anaesthesia for caesarean delivery (T4 block and left uterine displacement)</h2>
  <p class="intro">For caesarean delivery a block up to the T4 dermatome is essential; the resulting sympathetic block is managed with left uterine displacement and a vasopressor (aortocaval compression: <a href="#/dersler/fizyoloji/82">Maternal physiology in pregnancy</a>).</p>

  <p>For caesarean delivery, anaesthesia of all dermatomes up to and including <code>T4</code> is required [[K7 s. 1626]]. Because of the accompanying sympathetic block, pre-existing hypovolaemia should be corrected with IV fluids; in contrast, prophylactic fluid loading has not been proven to reduce neuraxial hypotension in normovolaemic pregnant women [[K7 s. 1626]]. At the time of local anaesthetic injection, <code>phenylephrine</code> is titrated to keep blood pressure within <code>20%</code> of baseline, and a fall of about <code>10%</code> in blood pressure is to be expected [[K7 s. 1626]].</p>

  <p>Some studies suggest that phenylephrine causes less neonatal acidosis than ephedrine; however, IV <code>5–10 mg ephedrine</code> may be needed in a hypotensive pregnant woman with a low heart rate [[K7 s. 1626]]. After spinal injection the patient is positioned supine with the right hip elevated for left uterine displacement (LUD), <code>40%–50%</code> supplemental oxygen is given, and blood pressure is measured every <code>1–2 minutes</code> until stable [[K7 s. 1626]]. Hypotension after an epidural block generally develops more slowly; a slight Trendelenburg position may help to reach the <code>T4</code> level and prevent severe hypotension, but excessive Trendelenburg may impair pulmonary gas exchange [[K7 s. 1626]].</p>

  <p>Whichever agent is chosen for spinal anaesthesia, marked individual variability in the maximum dermatomal spread of anaesthesia should be expected [[K7 s. 1627]]. Pencil-point needles of <code>22G</code> or finer (Whitacre, Sprotte, Gertie Marx) reduce the incidence of PDPH [[K7 s. 1627]]. In obese patients the standard <code>9 cm (3.5 in)</code> needle may be too short, and <code>12–15.2 cm (4.75–6 in)</code> long needles (of larger diameter, such as a 22G Sprotte, to prevent bending) or a <code>6.3 cm (2.5 in) 20G Quincke</code> introducer for a <code>25G</code> pencil-point needle may be required [[K7 s. 1627]]. When epidural anaesthesia or CSE is preferred, the main advantage is that a supplemental dose can be given if surgery is prolonged and that postoperative analgesia can be provided; in CSE, titration must be done carefully because epidural drug may pass more rapidly through the dural hole made by the spinal needle [[K7 s. 1627–1629]].</p>

  <table class="tablo kl18c-tablo">
    <thead>
      <tr>
        <th>Technique</th>
        <th>Needle, agent and doses</th>
        <th>Clinical details and side effects</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Spinal anaesthesia</td>
        <td>In the lateral decubitus or sitting position, <code>≤22G</code> pencil-point needle (Whitacre, Sprotte, Gertie Marx); hyperbaric <code>50–60 mg lidocaine</code> (surgery ≤45 min) or <code>10–15 mg bupivacaine</code> (&gt;45 min) + <code>10–25 mcg fentanyl</code> or <code>5–10 mcg sufentanil</code> + <code>0.1–0.3 mg</code> preservative-free morphine; intrathecal fentanyl/sufentanil intensifies and prolongs the block without adversely affecting the neonate [[K7 s. 1627]]</td>
        <td>In obesity the standard <code>9 cm (3.5 in)</code> needle may be too short, and a <code>12–15.2 cm</code> needle (22G Sprotte to prevent bending) or a <code>6.3 cm 20G Quincke</code> introducer may be needed; morphine provides analgesia for up to 24 h but requires monitoring for delayed respiratory depression [[K7 s. 1627]]</td>
      </tr>
      <tr>
        <td>Continuous spinal anaesthesia</td>
        <td>After accidental dural puncture during an epidural attempt, the catheter is advanced <code>3–5 cm</code> into the subarachnoid space [[K7 s. 1627]]</td>
        <td>A reasonable option, especially in obese patients; it allows titratable injection and intraoperative supplementation when needed [[K7 s. 1627]]</td>
      </tr>
      <tr>
        <td>Epidural anaesthesia</td>
        <td>After negative aspiration and a test dose, <code>15–35 mL</code> (2% lidocaine + 1:200 000 adrenaline or 3% chloroprocaine) in <code>5 mL</code> increments + <code>50–100 mcg fentanyl</code> or <code>10–20 mcg sufentanil</code>; to hasten onset, <code>1 mEq</code> sodium bicarbonate (<code>7.5%–8.4%</code>) per <code>10 mL</code> of lidocaine [[K7 s. 1627–1628]]</td>
        <td>If pain develops as the sensory block recedes, a further 5 mL is given; for patchy block before delivery, <code>10–20 mg ketamine + 1–2 mg midazolam</code> or <code>30% N2O</code>, after delivery IV opioid without excessive sedation, for refractory pain GA + ETT; for nausea <code>ondansetron 4 mg IV</code> [[K7 s. 1628]]</td>
      </tr>
      <tr>
        <td>Postoperative epidural and CSE</td>
        <td><code>5 mg</code> epidural morphine (<code>6–24 h</code>) or fentanyl <code>25–75 mcg/h</code> / sufentanil <code>5–10 mcg/h</code> (~<code>10 mL/h</code>) or <code>2 mg</code> butorphanol; in CSE, spinal anaesthesia plus an epidural catheter [[K7 s. 1628–1629]]</td>
        <td>Epidural morphine can cause recurrent herpes labialis in <code>3.5%–30%</code> of patients after 2–5 days; butorphanol causes marked somnolence; in CSE the dural hole increases drug passage, so epidural doses are titrated carefully [[K7 s. 1628–1629]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl18c_lud', 'Left uterine displacement (LUD) and aortocaval decompression in caesarean delivery')}
</section>

<section class="wrap blk ders-sec" id="kl18c-genel">
  <h2>General anaesthesia, aspiration prophylaxis and failed intubation</h2>
  <p class="intro">The two main causes of maternal mortality related to general anaesthesia are aspiration of gastric contents and failed intubation; therefore antacid prophylaxis in advance, correct head-and-shoulder positioning and a clear failed-airway plan are essential.</p>

  <p>All caesarean patients should receive <code>30 mL 0.3 M sodium citrate</code> as a non-particulate antacid <code>30–45 minutes</code> before induction [[K7 s. 1629]]. In patients with additional aspiration risk, such as morbid obesity, symptoms of gastro-oesophageal reflux, a possibly difficult airway, or emergency surgery with incomplete fasting, IV <code>ranitidine 50 mg</code> or <code>metoclopramide 10 mg</code> (or both) should be given <code>1–2 hours</code> before induction [[K7 s. 1629]]. In high-risk elective cases, <code>40 mg oral omeprazole</code> the night before and on the morning of surgery is quite effective [[K7 s. 1629]]. Although anticholinergics may theoretically reduce lower oesophageal sphincter tone, premedication with <code>0.1 mg glycopyrronium bromide</code> should be considered to reduce airway secretions when a difficult airway is anticipated [[K7 s. 1629]].</p>

  <p>The higher risk of failed intubation in pregnant than in non-pregnant women is attributed to airway oedema, a full set of teeth at a young age, and large breasts obstructing the laryngoscope handle in patients with short necks [[K7 s. 1629]]. In the examination of the neck, mandible, teeth and oropharynx, the Mallampati class, short neck, receding mandible, protruding upper incisors and a history of previous difficult intubation should be carefully assessed [[K7 s. 1629]]. In obese pregnant women, the flat supine position restricts head extension and makes laryngoscopy difficult; elevating the shoulders (ramped position) provides some cervical flexion and more favourable extension at the atlanto-occipital joint, which facilitates endotracheal intubation [[K7 s. 1629–1630]].</p>

  <p>When a difficult airway is suspected, regional anaesthesia or awake fibreoptic techniques should be considered as alternatives to standard rapid sequence induction [[K7 s. 1630]]. The authors of K7 emphasise that video-assisted laryngoscopy (GlideScope or Storz C-MAC) has greatly reduced the likelihood of difficult and failed tracheal intubation at their institution [[K7 s. 1629, 1631]]. Even so, a clear rescue plan for failed intubation after induction must be prepared before surgery [[K7 s. 1631–1632]].</p>

  <div class="card">
    <p><strong>Difficult airway equipment to have ready in the operating theatre and the failed intubation plan (Figure 41–3):</strong></p>
    <ul>
      <li><strong>Essential airway equipment:</strong> Various laryngoscope blades, a short-handled laryngoscope, at least one spare <code>6 mm</code> endotracheal tube with a stylet in place, Magill forceps, an LMA, an intubating LMA (Fastrach), a fibreoptic bronchoscope, a video laryngoscope (GlideScope or C-MAC), a transtracheal jet ventilation (TTJV) set and, if necessary, an oesophageal-tracheal Combitube should be immediately available [[K7 s. 1629–1630]].</li>
      <li><strong>Anticipated difficult airway:</strong> Regional anaesthesia or awake fibreoptic intubation should be considered instead of standard rapid sequence induction; video laryngoscopy has markedly reduced the likelihood of difficult and failed intubation [[K7 s. 1630–1631]].</li>
      <li><strong>Failed intubation — if there is NO fetal distress:</strong> Call for help; if oxygenation and ventilation via face mask or LMA with cricoid pressure are adequate, the patient is woken up and one proceeds to awake intubation or regional anaesthesia [[K7 s. 1631–1632]].</li>
      <li><strong>Failed intubation — if there IS fetal distress:</strong> If ventilation by mask or LMA (+ cricoid pressure) is adequate, delivery is started; a potent volatile agent in oxygen (<code>sevoflurane</code>, which may be least likely to depress ventilation, or halothane, with spontaneous breathing if possible) is continued, nitrous oxide may be added with the volatile reduced once the baby is delivered, and intubation through the LMA may be considered [[K7 s. 1631–1632]].</li>
      <li><strong>Can't intubate, can't ventilate:</strong> If ventilation cannot be achieved by mask, LMA with cricoid pressure, Combitube or TTJV, a surgical airway (<code>cricothyrotomy</code> or <code>tracheostomy</code>) is established immediately and the baby is delivered [[K7 s. 1631–1632]].</li>
    </ul>
  </div>

  ${sekil('kl18c_hava', 'Ramped (shoulder-elevated) position in the obese pregnant woman', [
    'In the flat supine position head extension is restricted; laryngoscopy becomes difficult in an obese pregnant woman with a short neck.',
    'Elevating the shoulders provides cervical flexion and atlanto-occipital extension.'
  ])}

  <div class="viz"><div class="viz-head"><h3>Head, neck and shoulders in the flat supine and ramped positions</h3></div><div data-viz="kl18c_hava_res"></div><p class="viz-cap" aria-live="polite"></p></div>
  ${sekil('kl18c_alg', 'Obstetric failed intubation algorithm', [
    'If ventilation by mask/LMA with cricoid pressure is adequate after failed intubation and there is no fetal distress, the patient is woken up.',
    'If there is fetal distress, delivery is performed while ventilation is maintained under sevoflurane + oxygen; if ventilation is inadequate, use TTJV or establish a surgical airway.'
  ])}

  <div class="viz"><div class="viz-head"><h3>Equipment on the obstetric difficult airway trolley</h3></div><div data-viz="kl18c_alg_res"></div><p class="viz-cap" aria-live="polite"></p></div></section>

<section class="wrap blk ders-sec" id="kl18c-uygulama">
  <h2>The recommended 10-step general anaesthesia technique for caesarean delivery</h2>
  <p class="intro">For caesarean delivery under general anaesthesia, rapid sequence induction, controlled ventilation, low-dose volatile maintenance after delivery and a uterotonic protocol are carried out as a standard sequence.</p>

  <p>The recommended general anaesthesia sequence for caesarean delivery begins with positioning the patient supine with a wedge under the right hip for left uterine displacement (LUD) and denitrogenation with <code>3–5 minutes of 100% oxygen</code> while the monitors are attached [[K7 s. 1633]]. After the surgical field has been prepped and draped, and while the surgeons are ready, rapid sequence induction is performed under cricoid pressure with <code>2 mg/kg propofol</code> (or <code>1–2 mg/kg ketamine</code> in hypovolaemic patients) together with <code>1.5 mg/kg suxamethonium</code>; methohexital and etomidate offer little or no additional benefit [[K7 s. 1633]]. Surgery is almost always started only after correct placement of the endotracheal tube has been confirmed, and excessive hyperventilation (<code>PaCO2 &lt;25 mm Hg</code>), which reduces uterine blood flow and may be associated with fetal acidosis, is avoided [[K7 s. 1633]].</p>

  <div class="card">
    <p><strong>Maintenance, uterotonic therapy and emergence steps:</strong></p>
    <ul>
      <li><strong>Maintenance before and after delivery:</strong> Until the baby is delivered, a volatile agent up to an end-tidal <code>1 MAC</code> is used in oxygen with <code>50% air</code>; after delivery the volatile agent is reduced to <code>0.75 MAC</code> and nitrous oxide up to <code>70%</code> may be added (printed in the book as "0.75% MAC") [[K7 s. 1633]]. This low volatile level provides amnesia but generally does not cause excessive uterine relaxation or block the response to oxytocin [[K7 s. 1633]].</li>
      <li><strong>Muscle relaxant and magnesium interaction:</strong> Intermediate-acting relaxants such as cisatracurium, vecuronium or rocuronium are chosen; however, in women receiving magnesium sulphate the duration of block may be prolonged [[K7 s. 1633]].</li>
      <li><strong>Oxytocin and management of atony:</strong> In elective caesarean delivery at low risk of haemorrhage, a slow <code>0.3–1 IU IV oxytocin</code> bolus over 1 minute followed by a <code>5–10 IU/h IV</code> infusion for 4 hours is an evidence-based approach; propofol, an opioid or a benzodiazepine may be added for amnesia [[K7 s. 1633]]. If the uterus does not contract readily, an opioid is given and the halogenated agent is stopped; <code>0.2 mg methylergometrine (methylergonovine)</code> in <code>100 mL</code> normal saline as an IV infusion over 10 minutes, or <code>0.25 mg 15-methyl prostaglandin F2α (Hemabate)</code> intramuscularly, may be given [[K7 s. 1633–1634]].</li>
      <li><strong>Awake extubation:</strong> Before emergence the stomach contents are aspirated with an orogastric tube, neuromuscular block is fully reversed, the gastric tube is removed, and the patient is extubated fully awake to prevent aspiration [[K7 s. 1634]].</li>
    </ul>
  </div>

  <p class="atlas-not"><strong>Atlas note:</strong> The book recommends IV <code>50 mg ranitidine</code>; ranitidine was withdrawn from the US and EU markets in 2020 because of NDMA contamination, and another H2 receptor antagonist (e.g. famotidine) is used instead.</p>
  <p class="atlas-not"><strong>Atlas note:</strong> The book says methylergometrine can be given by IV infusion; the product information advises against routine IV use because of the risk of sudden hypertension and cerebrovascular events, and the drug is contraindicated in hypertension/pre-eclampsia.</p>

  ${sekil('kl18c_rsi', 'General anaesthesia for caesarean delivery in 10 steps: anaesthetic record chart', [
    'Steps 1–5: Right hip wedge (LUD), 3–5 min 100% O2, propofol/ketamine + suxamethonium RSI with cricoid pressure, maintaining PaCO2 ≥25 mm Hg.',
    'Steps 6–7: Until delivery 1 MAC volatile + 50% O2/air; after delivery 70% N2O + 0.75 MAC volatile and a 0.3–1 IU oxytocin bolus + 5–10 IU/h infusion.',
    'Steps 8–10: For atony, stop the halogenated agent and give an opioid, with methylergometrine or carboprost as needed. Suction the stomach via an orogastric tube, fully reverse neuromuscular block and extubate the patient awake.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18c-acil">
  <h2>Emergency caesarean delivery ("crash C-section" vs selected delay)</h2>
  <p class="intro">In emergency caesarean delivery the real-time degree of danger to mother and fetus should be clarified with the obstetrician; in this way, in suitably selected cases, unnecessary general anaesthesia can be avoided and the opportunity for regional anaesthesia preserved.</p>

  <p>Indications for emergency caesarean delivery include massive haemorrhage (placenta praevia or accreta, placental abruption, uterine rupture), umbilical cord prolapse and severe fetal distress [[K7 s. 1634]]. A true emergency requiring immediate delivery ("crash C-section") must be distinguished from a situation that allows some delay; for this, whether the fetus, the mother or both are in immediate danger should be determined in close communication with the obstetrician [[K7 s. 1634]].</p>

  <p>The choice of technique is determined by maternal safety (airway, aspiration risk), technical problems and the experience of the anaesthetist [[K7 s. 1634]]. Because the diagnosis of a non-reassuring fetal status, an ill-defined term, often rests on fetal heart rate monitoring, whose predictive accuracy is limited, and because fetal status may change while the patient is being brought to the operating theatre, the criteria should be reviewed again [[K7 s. 1634–1635]]. Continuing fetal monitoring in the operating theatre may show that extra time is available and thereby prevent an unnecessary induction of general anaesthesia [[K7 s. 1635]]. Rapid regional anaesthesia (an epidural with <code>3% chloroprocaine</code> or alkalinised <code>2% lidocaine</code>, or a spinal anaesthetic) is an option, particularly in pregnant women with an anticipated difficult airway or a high aspiration risk; in contrast, a regional technique may be problematic in severely hypovolaemic or hypotensive patients [[K7 s. 1634–1635]]. When general anaesthesia is chosen, <code>four maximal breaths of 100% oxygen</code> while the monitors are attached provide rapid and adequate denitrogenation; in a hypotensive/hypovolaemic patient <code>1 mg/kg ketamine</code> may be used instead of propofol, and a video laryngoscope is kept immediately ready [[K7 s. 1634]].</p>

  <table class="tablo kl18c-tablo">
    <thead>
      <tr>
        <th>Fetal distress criterion (Table 41–5)</th>
        <th>Diagnostic meaning and limitation</th>
        <th>Effect on the anaesthetic decision</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Non-reassuring FHR pattern</td>
        <td>Recurrent late decelerations, loss of beat-to-beat variability with late/deep decelerations, or a sustained heart rate of <code>&lt;80 beats/min</code> [[K7 s. 1635]]</td>
        <td>Because the false-positive rate is relatively high, the FHR should be reassessed in the operating theatre [[K7 s. 1635]]</td>
      </tr>
      <tr>
        <td>Fetal scalp pH and additional findings</td>
        <td>Fetal scalp <code>pH &lt;7.20</code>, meconium-stained amniotic fluid and intrauterine growth restriction [[K7 s. 1635]]</td>
        <td>Confirmation by scalp pH and pulse oximetry may reduce unnecessary emergency general anaesthesia; in a true emergency, 4 maximal breaths + ketamine/propofol RSI is chosen [[K7 s. 1634–1635]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl18c_acil', 'Emergency caesarean delivery: true emergency or is there extra time?', [
    'True emergency (massive haemorrhage, severe fetal distress, cord prolapse): in severe hypovolaemia 4 maximal breaths of 100% O2 + ketamine 1 mg/kg + suxamethonium RSI.',
    'If time permits (suspected false-positive FHR / difficult airway): after FHR confirmation in the operating theatre, 3% chloroprocaine, alkalinised 2% lidocaine or spinal.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18c-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">3 five-statement T/F questions based on K7 Chapter 41: anaesthesia for caesarean delivery, T4 neuraxial block and the obstetric difficult airway.</p>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18c-1"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18c-2"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18c-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl18c-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <p><strong>Scenario.</strong> A 38-week pregnant woman with a BMI of 41 kg/m² and a short neck is being taken for a non-emergency caesarean delivery because of recurrent late fetal decelerations and meconium-stained fluid. She has no functioning epidural catheter, and on rapid assessment Mallampati III and a receding mandible are found. On arrival in the operating theatre, the fetal heart rate is measured at 125 beats/min with beat-to-beat variability present.</p>
    <p><strong>Question.</strong> How would you choose the anaesthetic technique in this patient, what specific preparations would you make for the technique you choose, and how would you apply the algorithm if general anaesthesia were necessary and intubation failed?</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Reassessment of urgency and choice of technique:</strong> An FHR of 125 beats/min with preserved variability on fetal monitoring in the operating theatre shows that there is no need for delivery within seconds ("crash C-section"); in an anticipated difficult airway such as Mallampati III + obesity in particular, rapid regional (spinal or CSE) anaesthesia is preferred [[K7 s. 1630, 1634–1635]]. Even so, 30 mL 0.3 M sodium citrate (+ ranitidine/metoclopramide if necessary) and a video laryngoscope are kept ready [[K7 s. 1626, 1629–1630]].</li>
    <li><strong>Spinal anaesthesia in the obese pregnant woman and LUD management:</strong> Because the standard 9 cm needle may be too short, a 12–15.2 cm long spinal needle (e.g. 22G Sprotte) or a 25G pencil-point needle through a 6.3 cm 20G Quincke introducer is used; the target dermatome is T4 [[K7 s. 1626–1627]]. After injection, a wedge under the right hip (LUD), 40%–50% O2 and prophylactic phenylephrine titration to keep blood pressure within 20% of baseline are applied [[K7 s. 1626]].</li>
    <li><strong>Preparation if general anaesthesia is needed:</strong> The shoulders are elevated with the ramped position to provide cervical flexion and atlanto-occipital extension; a short-handled laryngoscope, a 6 mm spare tube with a stylet, a video laryngoscope, an LMA/Fastrach and TTJV are kept ready [[K7 s. 1629–1630]].</li>
    <li><strong>Failed intubation algorithm (Figure 41–3):</strong> Call for help and attempt ventilation by mask or LMA with cricoid pressure; if ventilation is adequate and there is no fetal distress, the patient is woken up and awake fibreoptic intubation/regional anaesthesia is performed; if there is fetal distress, delivery is started under sevoflurane + oxygen; if ventilation is also impossible with mask/LMA/Combitube/TTJV, perform an immediate cricothyrotomy or tracheostomy [[K7 s. 1631–1632]].</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> In the exam, summarise how the ramped position with the shoulders elevated in an obese pregnant woman, compared with normal flat positioning, prevents the laryngoscope handle from catching on the breast, and the "fetal distress present / absent" distinction in Figure 41–3.</div>
  <div class="note plain"><b>Additional questions.</b> The examiner may ask why, regardless of the type of anaesthesia, the interval from uterine incision to delivery should be kept under 3 minutes, or about the side effect of herpes labialis (3.5%–30%) that can be seen after 5 mg postoperative epidural morphine.</div>
</section>

<section class="wrap blk ders-sec" id="kl18c-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>In caesarean delivery, regional anaesthesia (<code>T4</code> sensory level) is the first choice because it reduces aspiration, fetal drug exposure and airway-related deaths; with all techniques, if the uterine incision-to-delivery interval is <code>&gt;3 min</code>, Apgar scores and pH fall [[K7 s. 1624–1626]].</li>
    <li>For spinal anaesthesia, hyperbaric lidocaine (<code>50–60 mg</code>) is chosen for <code>≤45 min</code> and bupivacaine (<code>10–15 mg</code>) + opioid for <code>&gt;45 min</code>; for hypotension, left uterine displacement, <code>phenylephrine</code> (less fetal acidosis) and, for bradycardia, <code>5–10 mg ephedrine</code> are used [[K7 s. 1626–1627]].</li>
    <li>For epidural caesarean delivery, <code>15–35 mL</code> of <code>2% lidocaine</code> (+ bicarbonate 1 mEq/10 mL) or <code>3% chloroprocaine</code> is given in divided doses; for a patchy block, <code>10–20 mg ketamine + 1–2 mg midazolam</code> or <code>30% N2O</code> may be used before delivery [[K7 s. 1627–1628]].</li>
    <li>For general anaesthesia, the essentials are <code>30 mL 0.3 M sodium citrate</code>, ranitidine/metoclopramide in the high-risk patient, shoulder elevation (ramp) in the obese, avoidance of PaCO2 <code>&lt;25 mm Hg</code>, and low-MAC volatile maintenance after delivery [[K7 s. 1629–1633]].</li>
    <li>In emergency caesarean delivery, true "crash" cases are separated from cases in which confirmation of the FHR in the operating theatre allows rapid regional anaesthesia; 4 maximal breaths of 100% O2 and, in hypovolaemia, <code>1 mg/kg ketamine</code> are used [[K7 s. 1634–1635]].</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="18c"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/18b">← Previous: Neuraxial analgesia in labour: epidural, CSE and complications</a>
    <a href="#/dersler/klinik/18d">Next: Complicated pregnancy: pre-eclampsia/HELLP, antepartum–postpartum haemorrhage and AFE →</a>
  </nav>
</section>`,
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl18c-1'] = soru(
    1,
    'Which of the following statements about regional anaesthesia, pharmacology and time thresholds for caesarean delivery are true?',
    'K7 Chapter 41 · Obstetric anaesthesia',
    [
      {
        t: 'Because ephedrine causes less neonatal acidosis than phenylephrine, it is the first choice for hypotension at caesarean delivery regardless of heart rate.',
        d: false,
        n: 'False. K7 states that some studies suggest phenylephrine causes less neonatal acidosis than ephedrine; ephedrine (5–10 mg IV) may be needed in a hypotensive patient with a low heart rate [[K7 s. 1626]].'
      },
      {
        t: 'To provide adequate visceral anaesthesia for caesarean delivery, the neuraxial block must rise to the T4 dermatome.',
        d: true,
        n: 'True. For caesarean surgery, a block of the dermatomes up to and including T4 is required [[K7 s. 1626]].'
      },
      {
        t: 'Regardless of the type of anaesthesia, neonates delivered more than 3 minutes after uterine incision have lower Apgar scores and pH values.',
        d: true,
        n: 'True. Under general anaesthesia, fetal depression is minimal when the induction-to-delivery interval is less than 10 min. An interval of more than 3 min from uterine incision to delivery lowers Apgar scores and pH regardless of the anaesthetic technique [[K7 s. 1626]].'
      },
      {
        t: 'Routine prophylactic fluid loading before spinal anaesthesia in normovolaemic pregnant women has been conclusively shown to prevent hypotension.',
        d: false,
        n: 'False. Existing hypovolaemia should be corrected; however, prophylactic hydration has not been proven effective in reducing neuraxial hypotension in a normovolaemic patient [[K7 s. 1626]].'
      },
      {
        t: 'If a caesarean section under spinal anaesthesia is expected to last longer than 45 minutes, 10–15 mg hyperbaric bupivacaine should be chosen instead of hyperbaric lidocaine.',
        d: true,
        n: 'True. Hyperbaric lidocaine (50–60 mg) is adequate for procedures lasting 45 min or less, whereas for caesarean delivery lasting >45 min 10–15 mg bupivacaine is preferred [[K7 s. 1627]].'
      }
    ]
  );

  VERI.sorular['kl18c-2'] = soru(
    2,
    'Which of the following are true regarding epidural supplemental doses for caesarean delivery, neuraxial technique in the obese pregnant woman and aspiration prophylaxis?',
    'K7 Chapter 41 · Obstetric anaesthesia',
    [
      {
        t: 'For pain due to a patchy epidural block just before the baby is delivered, high-dose intravenous pethidine or fentanyl is the first choice.',
        d: false,
        n: 'False. Pain due to a patchy block before delivery is treated with 10–20 mg IV ketamine + 1–2 mg midazolam or 30% nitrous oxide; IV opioids are left until after delivery [[K7 s. 1628]].'
      },
      {
        t: 'Non-particulate antacid prophylaxis is given only to pregnant women with additional aspiration risk factors; it is not needed in other caesarean patients.',
        d: false,
        n: 'False. All patients receive 30 mL 0.3 M sodium citrate 30–45 min before induction; those with additional risk factors also receive IV ranitidine and/or metoclopramide [[K7 s. 1629]].'
      },
      {
        t: 'Adding 1 mEq sodium bicarbonate per 10 mL to epidural 2% lidocaine solution increases the non-ionised free base and hastens the onset of the block.',
        d: true,
        n: 'True. Adding 1 mEq from 7.5% or 8.4% sodium bicarbonate solution to 10 mL of lidocaine provides faster onset and spread [[K7 s. 1628]].'
      },
      {
        t: 'To facilitate intubation in obese pregnant women with short necks, the head should be extended as far back as possible on a flat surface without supporting the shoulders.',
        d: false,
        n: 'False. The normal flat supine position prevents head extension; elevating the shoulders provides neck flexion and atlanto-occipital extension and facilitates intubation [[K7 s. 1629–1630]].'
      },
      {
        t: 'After 5 mg epidural morphine given for postoperative analgesia at the end of caesarean delivery, the incidence of recurrent herpes simplex labialis may increase within 2–5 days.',
        d: true,
        n: 'True. Recurrent herpes simplex labialis infection has been reported in 3.5%–30% of patients on days 2–5 after epidural morphine [[K7 s. 1628]].'
      }
    ]
  );

  VERI.sorular['kl18c-3'] = soru(
    3,
    'Which of the following statements about general anaesthesia for caesarean delivery, the failed intubation algorithm and emergency caesarean delivery are true?',
    'K7 Chapter 41 · Obstetric anaesthesia',
    [
      {
        t: 'In caesarean delivery under general anaesthesia, maternal PaCO2 should be lowered below 25 mm Hg to correct fetal acidosis.',
        d: false,
        n: 'False. Hyperventilation to a PaCO2 <25 mm Hg should be avoided because it can reduce uterine blood flow and is associated with fetal acidosis [[K7 s. 1633]].'
      },
      {
        t: 'If intubation fails in the absence of fetal distress but ventilation by face mask or LMA with cricoid pressure is adequate, the patient should be woken up.',
        d: true,
        n: 'True. If there is no fetal distress, the patient is woken up and awake intubation or regional anaesthesia is planned; if there is fetal distress, one proceeds to delivery while ventilation is maintained [[K7 s. 1631–1632]].'
      },
      {
        t: 'In pregnant women receiving magnesium sulphate, the effect of intermediate-acting muscle relaxants such as cisatracurium, vecuronium or rocuronium is markedly shortened.',
        d: false,
        n: 'False. In patients receiving magnesium sulphate, non-depolarising neuromuscular block may be prolonged [[K7 s. 1633]].'
      },
      {
        t: 'In elective caesarean delivery, after delivery in women at low risk of haemorrhage, a slow 0.3–1 IU IV oxytocin bolus over 1 minute and a 5–10 IU/h infusion for 4 hours is an evidence-based regimen.',
        d: true,
        n: 'True. K7 recommends this oxytocin regimen for elective caesarean deliveries at low risk of PPH; if atony persists, the halogenated agent is stopped and a uterotonic is added [[K7 s. 1633–1634]].'
      },
      {
        t: 'In emergency general anaesthesia, taking four maximal breaths of 100% oxygen while the monitors are attached can provide rapid and adequate denitrogenation.',
        d: true,
        n: 'True. In an emergency, 4 maximal breaths of 100% oxygen provide adequate denitrogenation, and in a hypotensive/hypovolaemic patient 1 mg/kg ketamine is used instead of propofol [[K7 s. 1634]].'
      }
    ]
  );
})();
