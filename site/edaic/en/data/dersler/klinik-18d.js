(function () {
  'use strict';

  VERI.sorular = VERI.sorular || {};

  function sekil(id, baslik, ekstra) {
    const ic = Array.isArray(ekstra)
      ? `<p class="viz-alt-metin">${baslik}:</p><ul>${ekstra.map((m) => `<li>${m}</li>`).join('')}</ul>`
      : `<p class="viz-alt-metin">${ekstra || baslik}</p>`;
    return `<div class="viz"><div class="viz-baslik">${baslik}</div><div data-viz="${id}">${ic}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  }

  SAYFALAR['dersler/klinik/18d'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 18 · Lesson 18d',
    baslik: 'Complicated pregnancy: pre-eclampsia/HELLP, antepartum and postpartum haemorrhage and AFE',
    lede: 'Umbilical cord prolapse and malpresentation emergencies, antepartum haemorrhage, chorioamnionitis and preterm tocolysis, severe pre-eclampsia/HELLP with magnesium management, heart disease, AFE and postpartum haemorrhage.',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-kord-distosi">Cord prolapse and dystocia</a>
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-antepartum">Antepartum haemorrhage</a>
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-prom-preterm">PROM, chorioamnionitis and preterm labour</a>
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-preeklampsi">Pre-eclampsia, HELLP and MgSO4</a>
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-kalp-afe">Heart disease and AFE</a>
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-pph">Postpartum haemorrhage</a>
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-p1">Part I</a>
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-p2">Part II</a>
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-ozet">Summary</a>
</nav>

<section class="wrap blk ders-sec" id="kl18d-kord-distosi">
  <h2>Umbilical cord prolapse, dystocia and malpresentations</h2>
  <p class="intro">In intrapartum mechanical emergencies such as umbilical cord prolapse and entrapment of the fetal head, protecting mother and fetus requires rapid change of position, emergency uterine relaxation or emergency delivery under general anaesthesia.</p>

  <p><strong>Umbilical cord prolapse</strong> complicates <code>0.2–0.6%</code> of deliveries, and cord compression rapidly leads to fetal asphyxia [[K7 s. 1635]]. Predisposing factors are excessive cord length, malpresentation (breech presentation in particular increases the risk of cord prolapse <code>more than 10-fold</code>), low birth weight, grand multiparity (&gt;5 pregnancies), multiple pregnancy and artificial rupture of the membranes [[K7 s. 1635, 1637]]. The diagnosis is suspected from sudden fetal bradycardia or deep decelerations and confirmed by physical examination [[K7 s. 1635]]. Immediately place the woman in a steep Trendelenburg or knee–chest position and manually elevate the presenting part back into the pelvis until emergency caesarean section under general anaesthesia. If the fetus is not viable, vaginal delivery can proceed [[K7 s. 1635–1636]].</p>

  <p><strong>In primary dysfunctional labour</strong> the defined thresholds are as follows: a prolonged latent phase is <code>&gt;20 h</code> in nulliparas and <code>&gt;14 h</code> in multiparas (cervix <code>≤4 cm</code> but fully effaced); arrest of dilatation is no change for <code>2 h</code> in the active phase; a protracted active phase is cervical dilatation of <code>&lt;1.2 cm/h</code> in nulliparas and <code>&lt;1.5 cm/h</code> in multiparas; a prolonged deceleration phase is marked slowing after <code>8 cm</code> (an oedematous cervix that appears to lose effacement); a prolonged second stage (protracted descent) is descent of <code>&lt;1 cm/h</code> in nulliparas and <code>&lt;2 cm/h</code> in multiparas, and arrest of descent is failure of the head to descend <code>1 cm</code> despite adequate pushing [[K7 s. 1636]]. The aetiology is probably ineffective contractions without a dominant myometrial pacemaker [[K7 s. 1636]]. The treatment of choice for a contraction disorder is intravenous oxytocin (starting at <code>1–6 mU/min</code> and, according to protocol, increasing by <code>1–6 mU/min</code> every <code>15–40 minutes</code>) [[K7 s. 1636]]. The use of amniotomy is controversial; as long as mother and fetus tolerate prolonged labour a watchful waiting approach is followed, but when an oxytocin trial fails, or when there is malpresentation or cephalopelvic disproportion, operative vaginal delivery or caesarean section is needed [[K7 s. 1636]].</p>

  <p><strong>Breech presentation</strong> complicates <code>3–4%</code> of deliveries and significantly increases both maternal and fetal morbidity and mortality [[K7 s. 1637]]. After <code>34 weeks</code> of gestation, before labour begins, external cephalic version (ECV) may be attempted; however, the fetus may spontaneously turn back to breech before labour begins, and some obstetricians give a tocolytic at the same time as the procedure [[K7 s. 1637]]. Epidural analgesia with <code>2% lidocaine + fentanyl</code> can facilitate ECV and increase the success rate; although ECV is successful in <code>75%</code> of patients, it can cause placental abruption and cord compression and require emergency caesarean section [[K7 s. 1637]]. Because the shoulders or head may become trapped after vaginal delivery of the trunk, some obstetricians choose caesarean section in all breech cases; if vaginal delivery is chosen, partial breech extraction by hand or with forceps is usually needed [[K7 s. 1637]]. If labour is well established before the epidural, epidural analgesia does not appear to increase the need for extraction and, by relaxing the perineum, may reduce the likelihood of head entrapment; nevertheless, even at caesarean section under regional anaesthesia, if the fetal head is trapped in the uterus the uterus can be relaxed by rapid general endotracheal anaesthesia with a volatile agent or with IV <code>50–100 mcg glyceryl trinitrate</code> [[K7 s. 1637]].</p>

  <p><strong>In abnormal vertex presentations</strong>, persistent occiput posterior presentation, which occurs when the fetal occiput does not rotate anteriorly on its own, leads to longer and more painful labour; rotation by hand, vacuum or forceps is usually needed but increases the risk of maternal and fetal injury; regional anaesthesia provides perineal analgesia and pelvic relaxation and facilitates rotation and forceps delivery [[K7 s. 1637]]. Face presentation, with hyperextension of the head, usually requires caesarean section; in compound presentation, in which an extremity enters the pelvis with the head or buttocks, vaginal delivery is usually possible because the extremity most often retracts as labour progresses [[K7 s. 1637]]. <strong>Shoulder dystocia</strong> (impaction of the shoulder behind the pubic symphysis, <code>0.2–2%</code>) is one of the main causes of birth injury, is difficult to predict, and its most important risk factor is fetal macrosomia; because delay during the manoeuvres may cause fetal asphyxia, emergency general anaesthesia may be needed if there is no epidural catheter [[K7 s. 1638]]. <strong>Multiple pregnancies</strong> (<code>~1:150</code> deliveries) are often complicated by breech presentation and prematurity; anaesthesia may be needed for version, extraction or caesarean section, and the second (and subsequent) baby is usually more depressed and asphyxiated than the first [[K7 s. 1638]]. Regional anaesthesia can minimise the need for sedatives/analgesics, shorten the interval between the two babies and improve the acid–base status of the second twin; however, in multiple pregnancies there is a marked tendency to hypotension from aortocaval compression, especially after a regional block [[K7 s. 1638]].</p>

  ${sekil('kl18d_distosi', 'Mechanism of cord prolapse and the dysfunctional labour curve', 'Cord compression and fetal heart rate trace in a sagittal pelvic section; labour thresholds on the cervical dilatation–time curve.')}
  ${sekil('kl18d_distosi_res', 'Knee–chest position and manual elevation in umbilical cord prolapse', 'With the hips highest, gloved fingers hold the presenting fetal head up above the pelvic inlet and reduce pressure on the prolapsed cord. [[K7 s. 1635–1636]]')}
</section>

<section class="wrap blk ders-sec" id="kl18d-antepartum">
  <h2>Antepartum haemorrhage: praevia, abruption and uterine rupture</h2>
  <p class="intro">Antepartum haemorrhage is one of the leading causes of severe maternal morbidity in obstetric anaesthesia; the presence of pain, the possibility of concealed bleeding and the development of coagulopathy determine the emergency anaesthetic strategy; the causes are uterine atony, placenta praevia, placental abruption and uterine rupture [[K7 s. 1638]].</p>

  <table class="tablo kl18d-tablo">
    <thead>
      <tr>
        <th>Presentation and incidence</th>
        <th>Clinical features and pathophysiology</th>
        <th>Anaesthetic management and critical warning</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Placenta praevia (<code>~0.5%</code>)</td>
        <td>The placenta lies in front of the presenting fetal part; previous caesarean section, myomectomy, multiparity, advanced age and a large placenta increase the risk [[K7 s. 1638–1639]]. The classic finding is <strong>painless vaginal bleeding</strong>; an anterior praevia increases the risk of excessive bleeding at caesarean section [[K7 s. 1639]].</td>
        <td>Bed rest for mild–moderate bleeding at <code>&lt;37 wk</code>; at <code>&gt;37 wk</code> usually caesarean section (rarely vaginal delivery in a mild, low-lying case) [[K7 s. 1639]]. With active bleeding/instability, two large-bore IV cannulae, blood ready and emergency caesarean section under general anaesthesia are needed; because the lower uterine segment contracts poorly, bleeding may continue after delivery [[K7 s. 1639]].</td>
      </tr>
      <tr>
        <td>Placental abruption (<code>1–2%</code>)</td>
        <td>Premature separation of a normal placenta; most cases are mild (grade I), and up to <code>25%</code> are severe (grade III) [[K7 s. 1639]]. Hypertension, trauma, short cord, prolonged PROM, alcohol/cocaine and uterine anomaly are risk factors [[K7 s. 1639]]. There is <strong>painful vaginal bleeding</strong> + uterine tenderness; bleeding may stay concealed within the uterus [[K7 s. 1639]].</td>
        <td>Fibrinogen falls to <code>150–250 mg/dL</code> in moderate cases and typically to <code>&lt;150 mg/dL</code> with fetal death; DIC develops through plasminogen activation + tissue thromboplastin (fall in platelet count and factors V and VIII, rise in fibrin degradation products) [[K7 s. 1639–1640]]. Severe abruption requires emergency caesarean section and massive transfusion including clotting factors and platelets [[K7 s. 1639–1640]].</td>
      </tr>
      <tr>
        <td>Uterine rupture (<code>1:1000–3000</code>)</td>
        <td>(1) Dehiscence of a classical caesarean scar (VBAC) / extensive myomectomy; (2) iatrogenic (forceps, intrauterine manipulation); (3) spontaneous rupture associated with hypertonic contractions in prolonged labour (especially with oxytocin), fetopelvic disproportion or a very large, thin and weak uterus; uterine reconstruction also falls under (1) [[K7 s. 1640]]. Overt bleeding, fetal distress, loss of uterine tone and hypotension with concealed intra-abdominal bleeding are seen [[K7 s. 1640]].</td>
        <td>Even when epidural analgesia is in use during labour, rupture often presents with <strong>sudden-onset continuous abdominal pain and hypotension</strong> [[K7 s. 1640]]. Treatment is volume resuscitation, emergency laparotomy usually under general anaesthesia and, if necessary, hysterectomy with or without internal iliac (hypogastric) artery ligation [[K7 s. 1640]].</td>
      </tr>
    </tbody>
  </table>

  <p>In abruption, the choice between regional and general anaesthesia should be made according to the urgency of delivery, the haemodynamic stability of the mother and the presence of coagulopathy [[K7 s. 1639]]. Although bleeding in placenta praevia often stops spontaneously, massive haemorrhage can develop at any time; with active bleeding two wide-bore lines are placed, the intravascular deficit is replaced and blood is kept ready for transfusion; a history of previous placenta praevia or caesarean section increases the risk of abnormal placentation [[K7 s. 1639]]. In placental abruption, abdominal ultrasonography may support the diagnosis; however, because bleeding may stay concealed within the uterus, blood loss may be underestimated, and DIC due to fibrinolysis, especially after fetal death, and release of tissue thromboplastin requires replacement of clotting factors and platelets together with emergency caesarean section [[K7 s. 1639–1640]]. Likewise, because uterine rupture presents with overt vaginal bleeding, fetal distress, loss of uterine tone or hypotension accompanying concealed intra-abdominal bleeding, it requires rapid volume resuscitation and emergency laparotomy, usually under general anaesthesia [[K7 s. 1640]].</p>

  ${sekil('kl18d_kanama', 'Antepartum haemorrhage: placenta praevia, abruption and uterine rupture', 'Site of bleeding in praevia, abruption and rupture in a sagittal section of the uterus; incidence and fibrinogen indicator.')}
  ${sekil('kl18d_kanama_res', 'Anatomy of antepartum haemorrhage: praevia, retroplacental haematoma and scar rupture', 'On the left, placenta praevia covering the internal os; in the middle, retroplacental haematoma in fundal abruption; on the right, a full-thickness tear at an old scar with intra-abdominal clot. [[K7 s. 1638–1640]]')}
</section>

<section class="wrap blk ders-sec" id="kl18d-prom-preterm">
  <h2>PROM, chorioamnionitis and preterm labour</h2>
  <p class="intro">Management of premature rupture of membranes and preterm birth requires balancing the risk of infection against the risks of neonatal immaturity; tocolytic drugs, in turn, create important drug interactions in both general and regional anaesthesia.</p>

  <p><strong>Premature rupture of membranes (PROM)</strong> is leakage of amniotic fluid before labour begins; it complicates <code>10%</code> of pregnancies and up to <code>35%</code> of preterm deliveries; predisposing factors are a short cervix, previous PROM or preterm delivery, infection, multiple pregnancy, polyhydramnios and smoking [[K7 s. 1640]]. Unlike normal acidic vaginal secretions (pH &lt;6), alkaline amniotic fluid (<code>pH &gt;7.1</code>) turns nitrazine paper from orange to blue [[K7 s. 1640]]. Spontaneous labour begins within 24 hours in <code>90%</code> of patients; delivery is usually indicated at <code>&gt;34 weeks</code>, whereas at <code>&lt;34 weeks</code> expectant management may be applied with prophylactic antibiotics, tocolytics and two doses of glucocorticoid to accelerate lung maturation [[K7 s. 1640–1641]]. Prolonged rupture increases the risk of chorioamnionitis, abruption and postpartum endometritis [[K7 s. 1641]].</p>

  <p><strong>Chorioamnionitis</strong> is infection of the chorionic and amniotic membranes (which may also involve the placenta, uterus, cord and fetus); it is seen in up to <code>1–2%</code> of pregnancies, is usually, though not always, associated with membrane rupture, and develops through ascending bacterial spread from the vagina into the normally sterile amniotic cavity when the cervix dilates or the membranes rupture (more rarely through haematogenous spread or retrograde spread via the fallopian tubes) [[K7 s. 1641]]. The main maternal complications are preterm or dysfunctional labour often ending in caesarean section, intra-abdominal infection, septicaemia and postpartum haemorrhage; the fetal complications are acidosis, hypoxia and septicaemia [[K7 s. 1641]]. Fever (<code>&gt;38°C</code>), maternal and fetal tachycardia, uterine tenderness, foul-smelling/purulent fluid, marked leucocytosis (significant only when excessively raised, since the normal mean in labour is <code>15 000/μL</code>) and <code>CRP &gt;2 mg/dL</code> are the main findings; Gram staining of amniotic fluid obtained by amniocentesis helps to exclude infection [[K7 s. 1641]]. Although the risk of developing meningitis or epidural abscess is theoretically debated, evidence shows that this risk is very low; unless there is overt septicaemia, thrombocytopenia or coagulopathy, most clinicians offer regional anaesthesia to patients who have received antibiotic treatment [[K7 s. 1641]].</p>

  <p><strong>Preterm labour</strong> develops at <code>20–37 weeks</code> (the most common complication of the third trimester; <code>~8%</code> of live births in the USA); maternal factors are the extremes of age, inadequate antenatal care, unusual body habitus, increased physical activity, infections, previous preterm labour, multiple pregnancy and other illness or pregnancy complications [[K7 s. 1642]]. Complications are more frequent especially in neonates <code>&lt;30 weeks</code> or <code>&lt;1500 g</code> [[K7 s. 1642]]. PROM accompanies one third of preterm deliveries; the combination of PROM and preterm labour increases the likelihood of cord compression, and breech presentation increases the risk of cord prolapse in the preterm baby [[K7 s. 1642]]. Hyaline membrane disease (RDS) is common in preterm infants because surfactant production is usually adequate only after <code>35 weeks</code>, and the soft, poorly calcified cranium predisposes to intracranial haemorrhage in vaginal delivery [[K7 s. 1642]]. Current guidelines emphasise that evidence of lung maturity on fetal lung maturity (FLM) tests is not in itself a reason to proceed to early-term delivery, because outcomes in those delivered early-term despite test results indicating lung maturity have been found to be worse than in full-term deliveries [[K7 s. 1642]].</p>

  <div class="card">
    <p><strong>Preterm tocolysis and anaesthetic interactions:</strong></p>
    <ul>
      <li><strong>Aim of tocolysis (&lt;35 weeks):</strong> It delays delivery by 48 hours in <code>75%</code> of patients so that betamethasone can take effect, but the evidence for preventing preterm delivery in the long term is weak [[K7 s. 1642]].</li>
      <li><strong>Terbutaline (2.5–5 mg PO q4–6h):</strong> Because of β1 effects as well as β2, it causes tachycardia, arrhythmias, myocardial ischaemia, mild hypotension, hyperglycaemia, hypokalaemia from intracellular shift (rarely needs treatment; it may increase sensitivity to muscle relaxants) and, rarely, pulmonary oedema [[K7 s. 1642–1643]]. In general anaesthesia, care is needed with ketamine, ephedrine and isoflurane [[K7 s. 1643]].</li>
      <li><strong>Magnesium (6 g / 30 min + 2–4 g/h), nifedipine and NSAIDs:</strong> Magnesium promotes hypotension through vasodilatation and potentiates muscle relaxants; at <code>&gt;32 weeks</code> indometacin can cause transient fetal ductal constriction and oligohydramnios [[K7 s. 1642–1643]].</li>
      <li><strong>Management of delivery:</strong> If tocolysis fails, for vaginal delivery, episiotomy, low forceps and a spinal/epidural providing full pelvic relaxation are chosen for a controlled delivery with little pushing; caesarean section is performed for fetal distress, breech, intrauterine growth restriction or failure of labour to progress; residual tocolytics may impair uterine contraction after delivery, and preterm babies often require preparation for resuscitation before delivery [[K7 s. 1643]].</li>
    </ul>
  </div>

  ${sekil('kl18d_preterm', 'Preterm labour, PROM management and the nitrazine test by gestational age', 'PROM, tocolysis, indometacin and surfactant thresholds on a gestational age chart; nitrazine pH scale.')}
</section>

<section class="wrap blk ders-sec" id="kl18d-preeklampsi">
  <h2>Hypertensive disorders: pre-eclampsia, HELLP and magnesium management</h2>
  <p class="intro">Pre-eclampsia causes widespread vasoconstriction, hypovolaemia and organ damage through placental vascular dysfunction; when coagulation status permits, continuous epidural analgesia is the first choice, reducing the maternal stress response and airway risk.</p>

  <p>Hypertension in pregnancy is classified into three main groups: pregnancy-induced hypertension (often called pre-eclampsia), chronic hypertension present before pregnancy, and pre-eclampsia superimposed on chronic hypertension [[K7 s. 1643]]. Pre-eclampsia is usually defined, in a woman with previously normal blood pressure, as a systolic blood pressure higher than <code>140 mm Hg</code> or a diastolic pressure higher than <code>90 mm Hg</code> on two separate measurements at least 4 hours apart after <code>20 weeks</code> of gestation [[K7 s. 1643]]. Proteinuria (<code>&gt;300 mg/day</code> or a protein/creatinine ratio greater than <code>0.3</code>) is not mandatory for the diagnosis of pre-eclampsia but is present in about <code>75%</code> of cases [[K7 s. 1643–1644]]. When seizures occur the condition is called eclampsia, and when pre-eclampsia is accompanied by haemolysis, elevated liver enzymes and a low platelet count it is called HELLP syndrome [[K7 s. 1644]]. In the United States pre-eclampsia complicates about <code>7–10%</code> of pregnancies, whereas eclampsia is much rarer (1 in <code>10 000–15 000</code> pregnancies); severe pre-eclampsia causes or contributes to <code>7%</code> of maternal deaths and about <code>20%</code> of perinatal deaths, and maternal deaths most often result from stroke, pulmonary oedema, hepatic necrosis/rupture or a combination of these [[K7 s. 1644]].</p>

  <p>Placental vascular dysfunction increases production of <code>TXA2</code> (a potent vasoconstrictor and enhancer of platelet aggregation) and <code>endothelin-1</code> (a potent vasoconstrictor and platelet activator), while production of <code>PGI2</code> (a potent vasodilator and inhibitor of aggregation) and <code>nitric oxide (NO)</code> decreases; this heightened vascular reactivity and endothelial damage reduce placental perfusion and initiate widespread organ involvement [[K7 s. 1644]]. In addition to the standard findings, the criteria for severe pre-eclampsia are <code>BP &gt;160/110 mm Hg</code>, thrombocytopenia (<code>&lt;100 000/μL</code>), proteinuria <code>&gt;5 g/day</code>, hepatic dysfunction, progressive renal failure (serum creatinine <code>&gt;1.1 mg/dL</code>), oliguria, pulmonary oedema and CNS symptoms (headache, visual disturbance); liver rupture may develop in patients with HELLP syndrome [[K7 s. 1644–1645]]. In severe pre-eclampsia or eclampsia, haemodynamic profiles vary greatly: in most patients systemic vascular resistance is high and cardiac filling pressures are at the lower limit of normal, but cardiac output may be found decreased, normal or increased [[K7 s. 1646]].</p>

  <table class="tablo kl18d-tablo">
    <thead>
      <tr>
        <th>System (Table 41–6)</th>
        <th>Complications of pre-eclampsia</th>
        <th>Anaesthetic implication</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Neurological &amp; Pulmonary</td>
        <td>Headache, visual disturbance, hyperexcitability, seizure, intracranial haemorrhage, cerebral oedema; <strong>upper airway oedema</strong> and pulmonary oedema [[K7 s. 1645]]</td>
        <td>Airway oedema increases the risk of failed intubation; if there is no coagulopathy, continuous epidural for delivery is the first choice because it avoids intubation [[K7 s. 1646]]</td>
      </tr>
      <tr>
        <td>Cardiovascular &amp; Renal</td>
        <td>Decreased intravascular volume, increased arteriolar resistance, hypertension, heart failure; proteinuria, Na retention, ↓ GFR, renal failure [[K7 s. 1645]]</td>
        <td>Standard care in mild disease; in severe disease BP and hypovolaemia must be stabilised before the block, and in severe hypertension/oedema/oliguria an arterial line/CVP and echo-guided fluid should be considered [[K7 s. 1646–1647]]</td>
      </tr>
      <tr>
        <td>Hepatic &amp; Haematological</td>
        <td>Liver dysfunction, enzyme elevation, haematoma, rupture; coagulopathy, thrombocytopenia, platelet dysfunction, prolonged aPTT, microangiopathic haemolysis [[K7 s. 1645–1646]]</td>
        <td>Platelets and coagulation are checked before regional anaesthesia: avoiding regional anaesthesia at platelet counts <code>&lt;100 000/μL</code> is recommended, but down to <code>50 000/μL</code> may be accepted if the value is stable and thromboelastography (TEG) is normal [[K7 s. 1646–1647]]</td>
      </tr>
    </tbody>
  </table>

  <p>When there is no coagulopathy, continuous epidural anaesthesia is the first choice during labour and vaginal delivery in most pre-eclamptic women; moreover, this approach protects the patient from the risk of failed intubation due to severe upper airway oedema [[K7 s. 1646]]. Although regional anaesthesia is recommended to be avoided with a platelet count below <code>100 000/μL</code>, regional block may be performed in selected cases down to <code>50 000/μL</code> when the count remains stable and global coagulation is confirmed normal by thromboelastography [[K7 s. 1646–1647]].</p>

  <div class="card">
    <p><strong>Antihypertensive treatment, MgSO4 protocol and anaesthesia for caesarean section/delivery:</strong></p>
    <ul>
      <li><strong>Medical control and definitive treatment:</strong> Treatment consists of bed rest, sedation, repeated antihypertensives (usually <code>5–10 mg IV labetalol</code> or <code>5 mg IV hydralazine</code>), <code>MgSO4</code> to prevent hyperreflexia and convulsions (<code>4 g</code> loading + <code>1–3 g/h IV</code>, therapeutic level <code>4–6 mEq/L</code>) and corticosteroids if the fetus is viable and gestational age is <code>≤33 weeks</code> [[K7 s. 1646]]. In severe hypertension, pulmonary oedema or refractory oliguria, invasive arterial/central venous monitoring is required and an IV vasodilator infusion may be needed; definitive treatment is delivery of the fetus and placenta [[K7 s. 1646]].</li>
      <li><strong>Mild vs severe disease and neuraxial principles:</strong> In mild pre-eclampsia the standard approach is applied, and spinal and epidural cause similar falls in blood pressure; in severe disease, hypertension and hypovolaemia must be stabilised before anaesthesia [[K7 s. 1646]]. If hypotension is avoided, continuous epidural reduces catecholamine release and increases uteroplacental perfusion by up to <code>75%</code>, and careful fluid boluses guided by arterial pulse contour analysis or echocardiography may be given to correct hypovolaemia [[K7 s. 1647]]. The test dose with adrenaline is controversial because of doubts about its reliability and the risk of worsening hypertension; because pre-eclamptic women are very sensitive to vasopressors, hypotension is corrected with smaller than usual doses [[K7 s. 1647]]. Current evidence shows that spinal anaesthesia does not lower maternal blood pressure more severely than epidural, so both are reasonable options for caesarean section [[K7 s. 1647]].</li>
      <li><strong>General anaesthesia and MgSO4 toxicity:</strong> In severe hypertension, intra-arterial pressure monitoring is indicated in both general and regional anaesthesia; the hypertensive response to intubation is controlled with <code>5–10 mg IV labetalol</code> (which does not appear to alter placental flow) and intraoperative hypertension with short-term <code>nicardipine</code> or <code>clevidipine</code> infusions [[K7 s. 1647]]. Because MgSO4 potentiates non-depolarising relaxants, doses are reduced and guided with a peripheral nerve stimulator; MgSO4 toxicity, presenting with hyporeflexia, excessive sedation, blurred vision, respiratory impairment and cardiac depression, is treated with <code>1 g IV calcium gluconate over 10 minutes</code> [[K7 s. 1647]].</li>
    </ul>
  </div>

  ${sekil('kl18d_mgso4', 'Endothelial balance in pre-eclampsia and the therapeutic range of MgSO₄', 'TXA2/endothelin-1 versus PGI2/NO balance in a vessel section; serum magnesium indicator.')}
</section>

<section class="wrap blk ders-sec" id="kl18d-kalp-afe">
  <h2>Heart disease in pregnancy and amniotic fluid embolism (AFE)</h2>
  <p class="intro">Heart disease affects 2% of pregnancies. The choice between two anaesthetic strategies depends on how the patient responds to a fall in SVR. Amniotic fluid embolism is a life-threatening peripartum emergency presenting with sudden collapse, DIC and atony.</p>

  <p>The marked cardiovascular changes during pregnancy, labour and delivery mean that pregnant women with heart disease (<code>2%</code>) often decompensate in this period [[K7 s. 1647–1648]]. Although most pregnant patients with heart disease still have rheumatic heart disease, the number presenting with surgically corrected or palliated congenital heart lesions is steadily increasing; the main aim of anaesthetic management is to minimise the additional haemodynamic stresses of delivery and labour [[K7 s. 1648]]. Most patients are divided into two groups according to their response to a fall in systemic vascular resistance (SVR) [[K7 s. 1648]]:</p>

  <div class="card">
    <p><strong>Haemodynamic classification of cardiac patients in pregnancy:</strong></p>
    <ul>
      <li><strong>Group 1 (those who benefit from a neuraxial fall in SVR):</strong> Mitral regurgitation, aortic regurgitation, chronic heart failure and congenital lesions with left-to-right shunts [[K7 s. 1648]]. These patients benefit from the reduction in systemic vascular resistance caused by neuraxial analgesia and anaesthesia, but do not benefit from excess fluid; spinal or epidural sympathectomy lowers both preload and afterload, relieves pulmonary congestion and in some cases may increase cardiac output [[K7 s. 1648]].</li>
      <li><strong>Group 2 (those who cannot tolerate a fall in SVR and venous return):</strong> Aortic stenosis, congenital lesions with right-to-left or bidirectional shunts, and primary pulmonary hypertension [[K7 s. 1648]]. Because reductions in venous return (preload) or afterload are usually poorly tolerated in these patients, safer management is provided with intraspinal opioids alone, systemic drugs, pudendal nerve blocks and, when necessary, general anaesthesia [[K7 s. 1648]].</li>
    </ul>
  </div>

  <p><strong>Amniotic fluid embolism (AFE)</strong> is a rare but often fatal complication seen in about one in every <code>20 000</code> deliveries; in some series mortality reaches <code>86%</code> and mortality in the first hour may exceed <code>50%</code> [[K7 s. 1648]]. It can occur during labour, vaginal delivery, caesarean section or the postpartum period; amniotic fluid enters the maternal circulation through a breach in the uteroplacental membranes during vaginal or caesarean delivery or following placental abruption, placenta praevia or uterine rupture [[K7 s. 1648]]. Because various prostaglandins and leukotrienes in the amniotic fluid, in addition to the mechanical effects of fetal debris, also play a key role in the development of the syndrome, the term "anaphylactoid syndrome of pregnancy" has been proposed to emphasise the systemic effect of chemical mediators [[K7 s. 1648]].</p>

  <p>Patients typically present with sudden tachypnoea, cyanosis, shock and widespread bleeding, and mental status changes, including seizures, may develop; three main pathophysiological processes trigger the picture: (1) <strong>acute pulmonary embolism</strong>, (2) <strong>DIC</strong> and (3) <strong>uterine atony</strong> [[K7 s. 1648–1649]]. Pulmonary oedema has both cardiogenic and non-cardiogenic components, and acute left ventricular dysfunction is common [[K7 s. 1649]]. Although a definitive diagnosis can be made only by demonstrating fetal elements in the maternal circulation (mostly at autopsy or, rarely, by aspirating amniotic fluid from a central venous catheter), sudden respiratory distress and circulatory collapse should always suggest AFE; the initial picture may mimic acute pulmonary thromboembolism, venous air embolism, severe septicaemia, or liver rupture and cerebral haemorrhage in a pre-eclamptic patient [[K7 s. 1649]]. CPR and supportive care are essential in treatment; however, if cardiac arrest develops before the fetus is delivered, the effectiveness of closed chest compressions is at best limited, because in the supine position aortocaval compression impairs resuscitation, and with lateral tilt the force of compressions decreases [[K7 s. 1649]]. Because rapid delivery improves both maternal and fetal outcomes, emergency caesarean section should be performed immediately [[K7 s. 1649]]. After resuscitation, mechanical ventilation, fluid resuscitation and inotropes are given under invasive haemodynamic monitoring; atony is treated with oxytocin, methylergometrine and prostaglandin F2α, and coagulopathy with platelets and clotting factors according to laboratory results [[K7 s. 1649]].</p>

  ${sekil('kl18d_kalp_afe', 'Neuraxial block in heart disease and amniotic fluid embolism', 'Effect of a fall in SVR on group 1 and group 2 lesions in a four-chamber heart section; route of amniotic fluid in AFE.')}
</section>

<section class="wrap blk ders-sec" id="kl18d-pph">
  <h2>Diagnosis and anaesthetic management of postpartum haemorrhage (PPH)</h2>
  <p class="intro">In postpartum haemorrhage, defined as blood loss exceeding 500 mL after delivery, rapid identification of the aetiology, avoidance of a new neuraxial block in hypovolaemia, and stepwise uterotonic and surgical control are vital.</p>

  <p><strong>Postpartum haemorrhage</strong> is the leading cause of maternal mortality in developing countries; the diagnosis is made when blood loss after delivery exceeds <code>500 mL</code> and it affects up to <code>4%</code> of women who give birth; it is often associated with a prolonged third stage of labour, pre-eclampsia, multiple pregnancy and forceps delivery [[K7 s. 1649]]. The most common causes are <strong>uterine atony</strong> (often due to overdistension of the uterus, such as in multiple pregnancy and polyhydramnios, or to the use of a tocolytic agent before delivery), retained placenta, obstetric lacerations and uterine inversion; more rarely an underlying coagulation disorder may be responsible [[K7 s. 1649]].</p>

  <p>The anaesthetist is called to provide venous access, fluid/blood resuscitation and anaesthesia for careful examination of the vagina, cervix and uterus [[K7 s. 1650]]. Perineal lacerations can usually be repaired with local anaesthetic infiltration or pudendal nerve blocks [[K7 s. 1650]]. A residual block from previous epidural or spinal anaesthesia makes examination of the patient easier; however, additional support with an opioid, nitrous oxide or both may be needed for adequate comfort [[K7 s. 1650]]. In contrast, <strong>initiating spinal or epidural anaesthesia should be avoided in the presence of marked hypovolaemia</strong> [[K7 s. 1650]]. For manual removal of a retained placenta, replacement of an inverted uterus or repair of a major laceration, general anaesthesia is usually required [[K7 s. 1650]].</p>

  <div class="card">
    <p><strong>Drug protocol for uterine atony and surgical control:</strong></p>
    <ul>
      <li><strong>Oxytocin:</strong> In uterine atony, give a slow <code>0.3–1 IU IV</code> bolus over <code>1 minute</code>, followed by an infusion of <code>5–10 IU/h IV</code> [[K7 s. 1650]].</li>
      <li><strong>Methylergometrine and prostaglandin F2α:</strong> <code>0.2 mg</code> methylergometrine in <code>100 mL</code> normal saline (intravenous over 10 minutes) and <code>0.25 mg</code> prostaglandin F2α intramuscularly are used [[K7 s. 1650]].</li>
      <li><strong>Surgical and vascular control:</strong> In rare cases emergency laparotomy and hysterectomy may be needed; nevertheless, early ligation of the internal iliac (hypogastric) arteries or radiological embolisation may help to avoid hysterectomy and reduce blood loss [[K7 s. 1650]].</li>
    </ul>
  </div>

  <p class="atlas-not"><strong>Atlas note:</strong> The book gives methylergometrine as 0.2 mg IV (10 min); current product information does not recommend routine IV use, specifies IM administration as the usual route and considers it contraindicated in hypertension/pre-eclampsia. The 0.25 mg IM PGF2α in the book is the dose of 15-methyl PGF2α (carboprost) and it is avoided in asthma because of the risk of bronchospasm.</p>

  ${sekil('kl18d_pph', 'Postpartum haemorrhage: atonic uterus and stepwise uterotonic/surgical control', 'Contraction of the atonic uterus with uterotonics, bleeding rate and internal iliac ligation.')}
  ${sekil('kl18d_pph_res', 'Pelvic vessels and internal iliac artery ligation in postpartum haemorrhage', 'A ligature placed at the origin of the left internal iliac (hypogastric) artery reduces uterine blood flow while the lateral external iliac artery remains patent. [[K7 s. 1650]]')}
</section>

<section class="wrap blk ders-sec" id="kl18d-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">3 five-item True/False questions based on the topics of complicated pregnancy, pre-eclampsia/HELLP, haemorrhage and AFE in K7 Chapter 41.</p>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18d-1"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18d-2"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18d-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl18d-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <p><strong>Scenario.</strong> A 34-year-old pre-eclamptic woman at 32 weeks of gestation presents to the emergency department with severe headache, epigastric pain and a blood pressure of 172/114 mm Hg. Magnesium sulphate (4 g loading + 2 g/h) and labetalol are started. Two hours later, she develops vaginal bleeding with mild pain. Ultrasound suggests a retroplacental haematoma. Her platelet count is 82 000/μL, her fibrinogen is 140 mg/dL and the fetus is tachycardic.</p>
    <p><strong>Question.</strong> What diagnoses do the findings suggest? Describe how you would choose and manage the anaesthetic technique for emergency caesarean section, and explain how magnesium sulphate and the coagulation disorder affect the anaesthetic plan.</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Diagnostic assessment:</strong> The findings of BP 172/114 mm Hg, headache, epigastric pain and platelets 82 000/μL indicate severe pre-eclampsia (possible HELLP); the painful bleeding, retroplacental haematoma and fibrinogen of 140 mg/dL point to acute placental abruption and evolving DIC [[K7 s. 1639, 1644]].</li>
    <li><strong>Choice of technique (general anaesthesia):</strong> Although spinal or epidural is suitable for pre-eclampsia with stable coagulation, the risk of haemodynamic instability from active placental abruption and the development of DIC/coagulopathy with fibrinogen &lt;150 mg/dL make regional anaesthesia contraindicated; therefore emergency caesarean section under general anaesthesia is chosen [[K7 s. 1639–1640, 1646]].</li>
    <li><strong>Airway, haemodynamics and pharmacology:</strong> In severe pre-eclampsia, upper airway oedema increases the risk of failed intubation, so preparation is made for a difficult airway; close BP monitoring is performed with an intra-arterial catheter [[K7 s. 1645–1647]]. To suppress the hypertensive response to intubation, IV labetalol (5–10 mg) or short-acting nicardipine/clevidipine is used [[K7 s. 1647]]. Because the MgSO4 infusion potentiates non-depolarising muscle relaxants, reduce the dose and monitor neuromuscular blockade with a peripheral nerve stimulator; if toxicity such as hyporeflexia/respiratory depression develops, 1 g IV calcium gluconate is given over 10 minutes [[K7 s. 1647]].</li>
    <li><strong>Haemorrhage and PPH/DIC preparation:</strong> Establish two large-bore IV lines and prepare cryoprecipitate/fibrinogen, fresh frozen plasma, red cells and platelets. If uterine atony develops after delivery, consider IV oxytocin and 0.25 mg IM carboprost. Avoid methylergometrine in pre-eclampsia because it can raise blood pressure [[K7 s. 1640, 1650]].</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> In the exam, make clear the imbalance between the rise in TXA2 / endothelin-1 and the fall in PGI2 / NO in the pathophysiology of pre-eclampsia, and the link between the fall in fibrinogen in placental abruption and DIC.</div>
  <div class="note plain"><b>Follow-up questions.</b> The examiner may ask about suspicion of amniotic fluid embolism (AFE) and the need for immediate emergency delivery in the event of arrest, if the patient develops sudden cyanosis, cardiovascular collapse and refractory uterine atony after delivery.</div>
</section>

<section class="wrap blk ders-sec" id="kl18d-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>In umbilical cord prolapse, steep Trendelenburg/knee–chest position and manual elevation of the presenting part are used until emergency GA caesarean section; in breech, a volatile agent or <code>50–100 mcg IV glyceryl trinitrate</code> is used for an entrapped head at caesarean section [[K7 s. 1635–1637]].</li>
    <li>Placenta praevia (<code>0.5%</code>) presents with painless bleeding and placental abruption (<code>1–2%</code>) with painful/concealed bleeding, and in severe abruption fibrinogen falls to <code>&lt;150 mg/dL</code> and DIC develops; uterine rupture presents with sudden abdominal pain and hypotension even under epidural [[K7 s. 1638–1640]].</li>
    <li>In chorioamnionitis, regional block after antibiotics is safe if there is no overt sepsis or coagulopathy; in preterm tocolysis, terbutaline causes hypokalaemia/tachycardia, while MgSO4 causes potentiation of relaxants and a risk of atony [[K7 s. 1641–1643]].</li>
    <li>In pre-eclampsia, continuous epidural is the first choice for delivery (it increases perfusion by up to <code>75%</code>); the therapeutic range of <code>MgSO4</code> is <code>4–6 mEq/L</code> and toxicity is treated with <code>1 g IV calcium gluconate over 10 min</code>, and vasopressors are given at low doses [[K7 s. 1646–1647]].</li>
    <li>AFE (<code>1:20 000</code>) presents with acute PE + DIC + uterine atony and requires emergency caesarean section in arrest; in PPH (<code>&gt;500 mL</code>), a new neuraxial block is avoided in hypovolaemia, and oxytocin, methylergometrine and PGF2α are given, with internal iliac ligation if necessary [[K7 s. 1648–1650]].</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="18d"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/18c">← Previous: Anaesthesia for caesarean section: regional, general and emergency caesarean section</a>
    <a href="#/dersler/klinik/18e">Next: Fetal and neonatal resuscitation and non-obstetric surgery in the pregnant woman →</a>
  </nav>
</section>
`,
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl18d-1'] = soru(
    1,
    'Which of the following statements about the management of umbilical cord prolapse, malpresentation and antepartum haemorrhage are true?',
    'K7 Chapter 41 · Obstetric anaesthesia',
    [
      {
        t: 'Placenta praevia usually presents with painful vaginal bleeding and a hard, tender uterus on palpation, whereas bleeding in placental abruption is typically painless.',
        d: false,
        n: 'False. Placenta praevia typically presents with painless vaginal bleeding; painful vaginal bleeding and uterine tenderness are features of placental abruption [[K7 s. 1639]].'
      },
      {
        t: 'In umbilical cord prolapse with a viable fetus, place the woman in a steep Trendelenburg or knee–chest position and manually elevate the presenting part back into the pelvis until emergency caesarean section under general anaesthesia.',
        d: true,
        n: 'True. The aim is to relieve cord compression immediately and maintain relief until emergency delivery. If the fetus is not viable, vaginal delivery can proceed [[K7 s. 1635–1636]].'
      },
      {
        t: 'If the fetal head becomes entrapped in the uterus under regional anaesthesia during caesarean section, the uterus can be relaxed with 50–100 mcg of intravenous glyceryl trinitrate or by rapidly inducing general anaesthesia with a volatile agent.',
        d: true,
        n: 'True. Both provide rapid uterine relaxation to facilitate delivery of the entrapped head [[K7 s. 1637]].'
      },
      {
        t: 'Epidural analgesia used in labour always delays delivery of the second twin in multiple pregnancy and impairs acid–base status.',
        d: false,
        n: 'False. Regional anaesthesia may shorten the interval between delivery of the first and second twins, and some studies suggest that epidural analgesia improves the acid–base status of the second twin [[K7 s. 1638]].'
      },
      {
        t: 'Even when epidural analgesia is being used in labour, uterine rupture is often heralded by sudden-onset continuous abdominal pain and hypotension.',
        d: true,
        n: 'True. Despite epidural analgesia, sudden continuous abdominal pain and unexplained hypotension suggest uterine rupture and require emergency laparotomy [[K7 s. 1640]].'
      }
    ]
  );

  VERI.sorular['kl18d-2'] = soru(
    2,
    'Which of the following are true regarding the management of PROM, chorioamnionitis, preterm labour and pre-eclampsia/HELLP?',
    'K7 Chapter 41 · Obstetric anaesthesia',
    [
      {
        t: 'Regional anaesthesia can generally be offered to pregnant women with chorioamnionitis who have no signs of overt septicaemia, thrombocytopenia or coagulopathy and who have received antibiotic treatment.',
        d: true,
        n: 'True. In chorioamnionitis, the risk of meningitis/epidural abscess is, according to the evidence, very low; regional block can be performed in women who have received antibiotics and have no sepsis/coagulopathy [[K7 s. 1641]].'
      },
      {
        t: 'In the pathophysiology of pre-eclampsia, production of prostacyclin (PGI2) and nitric oxide increases excessively while thromboxane A2 (TXA2) decreases markedly.',
        d: false,
        n: 'False. In pre-eclampsia, production of the vasoconstrictors TXA2 and endothelin-1 increases while production of the vasodilators PGI2 and nitric oxide decreases [[K7 s. 1644]].'
      },
      {
        t: 'The therapeutic level of magnesium sulphate used in the treatment of pre-eclampsia is 4–6 mEq/L, and when toxicity develops it is treated with intravenous calcium gluconate (1 g over 10 min).',
        d: true,
        n: 'True. In MgSO4 toxicity, with signs such as hyporeflexia, sedation, blurred vision and respiratory/cardiac depression, the antidote is IV calcium gluconate [[K7 s. 1646–1647]].'
      },
      {
        t: 'Because pre-eclamptic women are resistant to vasopressors, when hypotension develops, phenylephrine or ephedrine should be given at twice the normal dose.',
        d: false,
        n: 'False. Pre-eclamptic patients tend to be very sensitive to vasopressors; hypotension should therefore be treated with smaller than usual doses [[K7 s. 1647]].'
      },
      {
        t: 'Giving NSAIDs such as indometacin for tocolysis after the 32nd week of pregnancy can cause fetal ductal constriction and oligohydramnios.',
        d: true,
        n: 'True. Fetal ductal constriction usually resolves when the drug is stopped, but NSAID-related fetal acute kidney injury can cause oligohydramnios [[K7 s. 1643]].'
      }
    ]
  );

  VERI.sorular['kl18d-3'] = soru(
    3,
    'Which of the following are true regarding heart disease in pregnancy, amniotic fluid embolism (AFE) and postpartum haemorrhage (PPH)?',
    'K7 Chapter 41 · Obstetric anaesthesia',
    [
      {
        t: 'Pregnant women with severe aortic stenosis or primary pulmonary hypertension tolerate the fall in SVR and preload caused by neuraxial sympathectomy poorly.',
        d: true,
        n: 'True. Group 2 patients (AS, right-to-left shunt, primary pulmonary hypertension) are better managed with intraspinal opioids alone, systemic agents, pudendal block and, if necessary, general anaesthesia [[K7 s. 1648]].'
      },
      {
        t: 'Amniotic fluid embolism presents with the triad of acute pulmonary embolism, disseminated intravascular coagulation (DIC) and uterine atony.',
        d: true,
        n: 'True. These three pathophysiological components are responsible for sudden tachypnoea, cyanosis, shock, left ventricular dysfunction and widespread bleeding [[K7 s. 1648–1649]].'
      },
      {
        t: 'If cardiac arrest develops due to AFE before the fetus is delivered, caesarean delivery should be postponed until after stabilisation because closed chest compressions are very effective.',
        d: false,
        n: 'False. Aortocaval compression impairs CPR in the supine position and chest compressions are weaker in the lateral tilt position; because rapid delivery improves the outcome, emergency caesarean section should be performed immediately [[K7 s. 1649]].'
      },
      {
        t: 'In postpartum haemorrhage, perineal lacerations can usually be repaired with local anaesthetic infiltration or a pudendal nerve block.',
        d: true,
        n: 'True. Repair of perineal lacerations is mostly done with local infiltration or pudendal block; in marked hypovolaemia, however, a new spinal/epidural is not started [[K7 s. 1650]].'
      },
      {
        t: 'In refractory postpartum haemorrhage, early ligation or embolisation of the internal iliac (hypogastric) arteries may help to avoid hysterectomy and reduce blood loss.',
        d: true,
        n: 'True. In severe bleeding unresponsive to uterotonics, early internal iliac ligation or embolisation may prevent the need for hysterectomy [[K7 s. 1650]].'
      }
    ]
  );
})();
