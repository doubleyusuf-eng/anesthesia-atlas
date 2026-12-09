(function () {
  'use strict';

  VERI.sorular = VERI.sorular || {};

  function sekil(id, baslik, ekstra) {
    const ic = Array.isArray(ekstra)
      ? `<p class="viz-alt-metin">${baslik}:</p><ul>${ekstra.map((m) => `<li>${m}</li>`).join('')}</ul>`
      : `<p class="viz-alt-metin">${ekstra || baslik}</p>`;
    return `<div class="viz"><div class="viz-baslik">${baslik}</div><div data-viz="${id}">${ic}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  }

  SAYFALAR['dersler/klinik/18e'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 18 · Lesson 18e',
    baslik: 'Fetal and neonatal resuscitation and non-obstetric surgery in the pregnant patient',
    lede: 'Fetal heart rate interpretation and intrauterine resuscitation, Apgar score and meconium management, the AHA neonatal resuscitation algorithm, neonatal drugs, teratogenic periods and a case of appendicitis in pregnancy.',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-fetal">Fetal resuscitation and FHR</a>
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-apgar">Newborn care, Apgar and meconium</a>
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-nrp">The depressed newborn and NRP</a>
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-ilac">Vascular access, fluids and drugs</a>
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-nonobstetrik">Non-obstetric surgery and teratogenicity</a>
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-olgu">Case discussion: Appendicitis in pregnancy</a>
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-p1">Part I</a>
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-p2">Part II</a>
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-ozet">Summary</a>
</nav>

<section class="wrap blk ders-sec" id="kl18e-fetal">
  <h2>Fetal resuscitation and fetal heart rate (FHR) monitoring</h2>
  <p class="intro">Resuscitation of the newborn begins during labour itself; any interruption of the uteroplacental circulation can lead to fetal asphyxia, and intrauterine asphyxia is the most common cause of neonatal depression.</p>

  <p>Fetal monitoring during labour serves to identify fetuses at risk, to detect fetal distress and to assess the response to acute interventions [[K7 s. 1650]]. These acute interventions include correcting maternal hypotension with fluids or vasopressors, giving the mother supplemental oxygen and reducing excessive uterine contractions (stopping oxytocin or giving a tocolytic) [[K7 s. 1650]]. According to some studies, a normal fetus can compensate for relative hypoxia for up to <code>45 minutes</code>; in this period, called fetal stress, blood flow is markedly redistributed mainly towards the heart, brain and adrenal glands [[K7 s. 1650–1651]]. However, with time progressive lactic acidosis and asphyxia produce increasing fetal distress and make urgent delivery necessary [[K7 s. 1651]].</p>

  <p><strong>Fetal heart rate (FHR)</strong> monitoring is currently the most useful method of monitoring fetal well-being; however, because on its own it has a <code>35%–50%</code> false-positive rate in predicting fetal compromise, the term "non-reassuring FHR" is now largely used instead of "fetal distress" [[K7 s. 1651]]. The most accurate recording is obtained with fetal scalp electrodes, which require rupture of the membranes and may carry a risk of amnionitis or fetal injury; three parameters are assessed: baseline heart rate, baseline variability and the relationship to contractions (deceleration patterns) [[K7 s. 1651]].</p>

  <div class="card">
    <p><strong>The three-tier FHR classification system and key parameters:</strong></p>
    <ul>
      <li><strong>Category I, II and III tracings:</strong> Category I tracings are normal; Category II tracings are indeterminate and do not predict abnormal fetal acid–base status; Category III tracings are abnormal, show either absent baseline variability with recurrent late decelerations, recurrent variable decelerations or bradycardia, or a sinusoidal pattern, and predict abnormal acid–base status [[K7 s. 1651]].</li>
      <li><strong>Baseline heart rate (normal 110–160 beats/min):</strong> It rises in prematurity, mild fetal hypoxia, chorioamnionitis, maternal fever, drugs given to the mother (anticholinergics or β-agonists) and, rarely, hyperthyroidism; it falls in post-term pregnancy, fetal heart block and fetal asphyxia [[K7 s. 1651]].</li>
      <li><strong>Baseline variability and the sinusoidal pattern:</strong> Beat-to-beat (R–R) variability is classified as minimal (<code>&lt;5</code>), moderate (<code>6–25</code>) or marked (<code>&gt;25 beats/min</code>); it reflects the health of the autonomic system, and its persistent reduction is a strong indicator of fetal asphyxia [[K7 s. 1651–1652]]. CNS depressants (opioids, barbiturates, volatile anaesthetics, benzodiazepines, magnesium sulphate), atropine, prematurity, fetal arrhythmias and anencephaly also reduce variability [[K7 s. 1652]]. The sinusoidal pattern, which resembles a smooth sine wave, is associated with fetal depression (hypoxia, drugs, anaemia secondary to Rh isoimmunisation) [[K7 s. 1652]].</li>
      <li><strong>Accelerations:</strong> These are rises of <code>≥15 beats/min</code> lasting longer than <code>15 seconds</code>; they are usually associated with fetal movements from about the 32nd week (<code>15–40</code> times per hour) and develop through increased catecholamines and decreased vagal tone, reflecting normal oxygenation [[K7 s. 1652]]. Fetal sleep, opioids/magnesium/atropine and hypoxia reduce accelerations; obtaining an acceleration with scalp or vibroacoustic stimulation is reassuring, whereas the absence of both variability and accelerations is a sign of fetal compromise [[K7 s. 1652]].</li>
    </ul>
  </div>

  <table class="tablo kl18e-tablo">
    <thead>
      <tr>
        <th>Deceleration / monitoring</th>
        <th>Mechanism and appearance</th>
        <th>Clinical interpretation and treatment</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Early (Type I) deceleration</td>
        <td>A vagal response due to compression of the fetal head or stretching of the neck during a contraction; usually a fall of <code>10–40 beats/min</code> and an exact mirror image of the contraction [[K7 s. 1652]]</td>
        <td>Seen during descent of the head and usually not associated with fetal distress [[K7 s. 1652]]</td>
      </tr>
      <tr>
        <td>Late (Type II) deceleration</td>
        <td>A slowing, sometimes as mild as <code>5 beats/min</code>, that appears at or after the peak of the contraction owing to the effect of falling PO2 on atrial chemoreceptors in the setting of placental insufficiency [[K7 s. 1652–1653]]</td>
        <td>It may be seen after acute hypotension/hypoxaemia with normal variability and resolves with treatment; in association with reduced variability it indicates prolonged asphyxia and may be an indication for fetal scalp sampling; complete loss of variability, however, is an ominous finding requiring immediate delivery [[K7 s. 1653]]</td>
      </tr>
      <tr>
        <td>Variable (Type III) deceleration</td>
        <td>The most common type; onset, duration and magnitude (often <code>&gt;30 beats/min</code>) vary, it begins abruptly and is due to umbilical cord compression with intermittent reduction of cord flow [[K7 s. 1654–1655]]</td>
        <td>It is typically associated with fetal asphyxia when FHR is <code>&lt;60 beats/min</code>, when fetal bradycardia lasts <code>&gt;60 seconds</code>, or when a recurrent bradycardia pattern continues for <code>&gt;30 minutes</code> [[K7 s. 1655]]</td>
      </tr>
      <tr>
        <td>Fetal scalp pH and intrauterine treatment</td>
        <td>Experience with scalp lactate, fetal pulse oximetry and ST-segment analysis is limited; fetal scalp blood pH measured after the membranes have ruptured is the most widely used adjunct, although it can give false-negative/false-positive results [[K7 s. 1655]]</td>
        <td>A scalp <code>pH &gt;7.20</code> is generally associated with a vigorous neonate. A <code>pH &lt;7.20</code> is often, though not always, associated with a depressed neonate. Interpreted alongside the FHR, this low pH calls for prompt operative delivery [[K7 s. 1655]]. Intrauterine treatment comprises position change (LUD), O2, IV fluid/ephedrine and reducing oxytocin; persistent stress and acidosis require urgent delivery [[K7 s. 1655]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl18e_fkh', 'Cardiotocography: simultaneous recording of FHR and uterine contractions', [
    'FHR above, uterine contraction below: an early deceleration is the mirror image of the contraction, a late deceleration begins after the peak of the contraction.',
    'A variable deceleration begins abruptly; it is associated with asphyxia if FHR falls below 60 beats/min or bradycardia lasts >60 s.',
    'The sinusoidal pattern has no variability (Category III); normal baseline rate is 110–160 beats/min.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18e-apgar">
  <h2>General care of the newborn, the Apgar score and meconium management</h2>
  <p class="intro">A qualified resuscitator whose sole responsibility is the newborn should be present at every delivery; Apgar scoring at 1 and 5 minutes and the presence of meconium shape the first intervention at birth.</p>

  <p>As the head is delivered, the nose, mouth and pharynx are suctioned with a bulb syringe, and once the trunk is delivered the skin is dried with a sterile towel [[K7 s. 1656]]. When cord pulsation stops or the newborn starts to breathe, the cord is clamped and the baby is placed on a radiant warmer with the bed tilted slightly head-down (Trendelenburg) [[K7 s. 1656]]. If, however, the baby is clearly depressed, the cord is clamped early and resuscitation begins at once [[K7 s. 1656]]. Normally breathing begins within <code>30 seconds</code> and becomes regular by <code>90 seconds</code>; the respiratory rate should be <code>30–60/min</code> (by chest auscultation) and the heart rate <code>120–160 beats/min</code> (by palpation of the cord base or auscultation of the precordium), and the newborn must be kept warm [[K7 s. 1656]].</p>

  <p>In addition to respiration and heart rate, colour, muscle tone and reflex irritability are assessed; recorded <code>1 and 5 minutes</code> after birth, the <strong>Apgar score (Table 41–7)</strong> remains the most valuable clinical assessment of the newborn [[K7 s. 1657]]. The <code>1-minute score</code> is closely related to survival, whereas the <code>5-minute score</code> has only a limited relationship to long-term neurological outcome [[K7 s. 1657]]. Vigorous newborns with a score of <code>8–10</code> need only gentle stimulation such as flicking the soles of the feet, rubbing the back and additional drying; a catheter is then passed gently through both nostrils to exclude choanal atresia, and through the mouth to aspirate the stomach and exclude oesophageal atresia [[K7 s. 1658]].</p>

  <table class="tablo kl18e-tablo">
    <thead>
      <tr>
        <th>Apgar sign (Table 41–7)</th>
        <th>0 points / 1 point</th>
        <th>2 points and clinical meaning</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Heart rate (beats/min) &amp; Respiratory effort</td>
        <td>HR: <code>0</code> (Absent) · <code>1</code> (&lt;100/min); Respiration: <code>0</code> (Absent) · <code>1</code> (Slow, irregular) [[K7 s. 1658]]</td>
        <td>HR <code>2</code> (&gt;100/min); Respiration <code>2</code> (Good, crying strongly); heart rate and respiration are the key indicators in the decision to resuscitate [[K7 s. 1656, 1658]]</td>
      </tr>
      <tr>
        <td>Muscle tone &amp; Reflex irritability</td>
        <td>Tone: <code>0</code> (Limp) · <code>1</code> (Some flexion); Reflex: <code>0</code> (No response) · <code>1</code> (Grimace) [[K7 s. 1658]]</td>
        <td>Tone <code>2</code> (Active movement); Reflex <code>2</code> (Cry) [[K7 s. 1658]]</td>
      </tr>
      <tr>
        <td>Colour</td>
        <td><code>0</code> (Blue or pale all over) · <code>1</code> (Body pink, extremities blue) [[K7 s. 1658]]</td>
        <td><code>2</code> (Pink all over); assessing central cyanosis is important in the decision on oxygenation [[K7 s. 1658, 1660]]</td>
      </tr>
    </tbody>
  </table>

  <p>The presence or absence of <strong>meconium</strong> in the amniotic fluid (in about <code>10%–12%</code> of deliveries) directly affects the initial management of the newborn at birth [[K7 s. 1658]]. Particularly after the <code>42nd week of gestation</code>, fetal distress is often accompanied by the passage of thick meconium into the amniotic fluid [[K7 s. 1658]]. Gasping-type fetal breathing movements during stress cause large volumes of meconium-stained amniotic fluid to enter the lungs; when the baby begins to breathe at birth, the meconium moves from the trachea and large airways towards the periphery of the lung [[K7 s. 1658]]. Thick or particulate meconium can obstruct the small airways and cause severe respiratory distress in <code>15%</code> of meconium-stained newborns, and persistent fetal circulation may develop in these babies [[K7 s. 1658]]. In addition, the incidence of pneumothorax is markedly higher in newborns with meconium aspiration (<code>10%</code> compared with <code>1%</code> of all vaginal deliveries) [[K7 s. 1659]]. If the baby has no apnoea or respiratory depression, no further suctioning is needed for thin meconium apart from careful suctioning of the oropharynx with a bulb syringe as the head emerges from the perineum, or from the uterus at caesarean section [[K7 s. 1659]]. With thick meconium, some clinicians intubate before the first breath and perform tracheal suctioning with a special suction device as the tube is withdrawn (up to <code>3 times</code>, until the meconium clears); however, recent evidence has questioned the benefit of this procedure even in the depressed baby [[K7 s. 1659]]. The stomach is then aspirated to prevent passive regurgitation, supplemental oxygen is given by face mask and the baby is observed closely [[K7 s. 1659]].</p>

  ${sekil('kl18e_apgar', 'Apgar ring: five signs, total score and 1-minute grouping', [
    'Five signs (heart rate, respiration, tone, reflex, colour) score 0–2 each; total 0–10.',
    '8–10 gentle stimulation; 5–7 stimulation + blow-by 100% O2 to the face; 3–4 bag–mask PPV; 0–2 immediate intubation ± compressions.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18e-nrp">
  <h2>Care of the depressed newborn, ventilation and chest compressions</h2>
  <p class="intro">About 6% of newborns need advanced life support; because intrauterine asphyxia is the most common cause, the focus of resuscitation is effective lung ventilation and oxygenation.</p>

  <p>In the resuscitation of depressed newborns, most of whom weigh under <code>1500 g</code>, at least two staff are involved, managing the airway and ventilation and giving chest compressions when necessary; the presence of a third person greatly facilitates placing an intravascular catheter and giving fluids or drugs [[K7 s. 1659]]. The anaesthesia provider caring for the mother may help only if this does not endanger the mother, and then only briefly; therefore a separate team is primarily responsible for neonatal resuscitation [[K7 s. 1659]].</p>

  <p>Because intrauterine asphyxia is the most common cause of neonatal depression, the focus of resuscitation is respiration and oxygenation; in addition, <strong>hypovolaemia</strong> contributes substantially [[K7 s. 1659]]. Early clamping of the umbilical cord, holding the baby above the level of the introitus before clamping, prematurity, maternal haemorrhage, cutting through the placenta at caesarean section, sepsis and twin-to-twin transfusion are causes of neonatal hypovolaemia [[K7 s. 1659]]. If the baby does not respond quickly to ventilatory support, vascular access should be established and a blood gas obtained, and pneumothorax (incidence <code>1%</code>) as well as airway anomalies such as tracheo-oesophageal fistula (<code>1:3000–5000</code>) or congenital diaphragmatic hernia (<code>1:2000–4000</code>) should be considered [[K7 s. 1659–1660]].</p>

  <p><strong>Grouping by the 1-minute Apgar score</strong> speeds the decision to resuscitate: in mildly asphyxiated newborns (Apgar <code>5–7</code>), tactile stimulation is sufficient while <code>100% oxygen</code> is blown across the face; moderately asphyxiated newborns (Apgar <code>3–4</code>) need temporary assisted positive pressure ventilation with bag and mask; severely depressed newborns (Apgar <code>0–2</code>) should be intubated immediately and chest compressions started if necessary [[K7 s. 1660]]. In addition, oxygen saturation is monitored with a pulse oximeter probe placed on the newborn’s palm and endotracheal placement is confirmed by capnography; although transcutaneous oxygen sensors are useful in showing tissue oxygenation, they take time to equilibrate at first [[K7 s. 1661]].</p>

  <div class="card">
    <p><strong>Rules for positive pressure ventilation (PPV) and intubation:</strong></p>
    <ul>
      <li><strong>Indications for PPV:</strong> Apnoea, gasping, persistent central cyanosis despite <code>100% oxygen</code>, or a heart rate that stays <code>&lt;100 beats/min</code> [[K7 s. 1660]].</li>
      <li><strong>Figure 41–5 targets:</strong> With laboured breathing or persistent cyanosis, consider positioning, clearing the airway, SpO2 monitoring and, if needed, supplemental O2 and CPAP; target preductal SpO2 is <code>60%–65%</code> at 1 min, <code>65%–70%</code> at 2 min, <code>70%–75%</code> at 3 min, <code>75%–80%</code> at 4 min, <code>80%–85%</code> at 5 min and <code>85%–95%</code> at 10 min [[K7 s. 1656–1657]].</li>
      <li><strong>Position and pressures:</strong> Because excessive flexion/extension of the neck causes obstruction, a towel <code>1 inch (~2.5 cm)</code> high is placed under the shoulders [[K7 s. 1660]]. Bag–mask PPV is given with <code>100% O2</code> at <code>30–60 breaths/min</code>; although the first breaths may go up to <code>40 cm H2O</code>, subsequent pressures should not exceed <code>30 cm H2O</code>, and gastric decompression with an <code>8F</code> tube eases ventilation; adequacy is checked by auscultation and chest movement [[K7 s. 1660]].</li>
      <li><strong>Indications for intubation and equipment:</strong> Ineffective or prolonged mask ventilation, the need to give drugs, or an HR that remains at the compression threshold requires intubation [[K7 s. 1660]]. Using straight blades (<code>Miller 00, 0 or 1</code> and videolaryngoscope neonatal blades), an ETT of <code>2.5 mm</code> for <code>&lt;1 kg</code>, <code>3.0 mm</code> for <code>1–2 kg</code> and <code>3.5 mm</code> for <code>&gt;2 kg</code> is placed [[K7 s. 1660]]. Pressure with the little finger on the hyoid bone brings the larynx into view; the correct diameter is confirmed by a slight leak at <code>20 cm H2O</code> pressure, and the depth at the lip is generally confirmed by the <code>6 cm + weight (kg)</code> rule [[K7 s. 1660–1661]]. Pulse oximetry with the probe on the newborn’s palm, capnography and exclusion of right bronchial intubation are essential; in a <code>&gt;2.5 kg</code> baby with a difficult airway (for example Pierre Robin), an <code>LMA no. 1</code> may be useful [[K7 s. 1661]].</li>
    </ul>
  </div>

  <p>If, after <code>30 seconds of adequate ventilation with 100% oxygen</code>, the HR remains <code>&lt;60 beats/min</code> (or, as stated in the K7 text, is in the <code>60–80 beats/min</code> range and not rising), chest compressions are started; if the HR is <code>60–80</code> and rising, ventilation is continued and the baby is observed [[K7 s. 1660–1662]]. The <strong>two-thumb technique</strong>, with the hands encircling the chest and the thumbs placed just below the nipple line, is generally preferred because it produces higher peak systolic and coronary perfusion pressures than the two-finger technique; in the alternative two-finger technique, the fingers are placed perpendicular to the lower third of the sternum [[K7 s. 1662–1663]]. K7 gives the compression rate as <code>120/min</code> and, in the figures, the sternal depression as about <code>1 cm</code> [[K7 s. 1662–1663]]. The compression depth should be about <strong>one third</strong> of the anteroposterior diameter of the chest and strong enough to produce a palpable pulse; compressions are alternated with ventilation at a <code>3:1</code> ratio, giving <code>90 compressions and 30 ventilations</code> per minute, and are stopped when the spontaneous HR exceeds <code>80 beats/min</code> [[K7 s. 1662–1663]].</p>

  <p class="atlas-not"><strong>Atlas note:</strong> The K7 text also recommends compressions when the HR is <code>60–80</code> and not rising (the threshold in Figure 41–5 is <code>&lt;60</code>); the current AHA/AAP 2025 recommendation is, if the HR is &lt;60/min despite 30 s of effective ventilation, a 3:1 ratio with 90 compressions + 30 breaths per minute (120 events/min in total) and a depth of 1/3 of the anteroposterior diameter.</p>

  <p class="atlas-not"><strong>Atlas note:</strong> K7 recommends PPV and stimulation with 100% O2; the current AHA/AAP and ERC recommendation is to start with 21% in the term baby and 21%–30% O2 in the preterm baby (&lt;35 wk), titrating to preductal SpO2 targets, and to reserve 100% O2 for chest compressions.</p>

  ${sekil('kl18e_nrp', 'Neonatal resuscitation algorithm and heart rate thresholds', [
    'After the initial steps, start PPV for apnoea, gasping or HR <100/min (30–60/min, first breaths ≤40, then ≤30 cm H2O).',
    'If HR is <60 after 30 s, intubate and start compressions at a 3:1 compression-to-ventilation ratio (90 compressions + 30 breaths/min); stop when HR is >80.',
    'If HR stays <60, adrenaline 0.01–0.03 mg/kg IV; ETT 2.5 mm for <1 kg, 3 mm for 1–2 kg, 3.5 mm for >2 kg.'
  ])}
  ${sekil('kl18e_nrp_res', 'Neonatal endotracheal intubation and chest compression techniques', 'View 1 shows intubation with a shoulder roll and a straight Miller blade; View 2 shows chest compressions with two thumbs and with two fingers. [[K7 s. 1660–1663]]')}
</section>

<section class="wrap blk ders-sec" id="kl18e-ilac">
  <h2>Vascular access, volume resuscitation and drugs in the newborn</h2>
  <p class="intro">In bradycardia or asystole that does not respond to effective ventilation and chest compressions, vascular access via the umbilical vein, volume expansion and targeted pharmacotherapy are life-saving.</p>

  <p>The easiest and preferred vascular route is cannulation of the umbilical vein with a <code>3.5F or 5F</code> catheter [[K7 s. 1663]]. The catheter tip should remain <strong>just below skin level</strong> and give free blood return; advancing it further can cause liver damage through direct infusion of hypertonic solutions into the liver [[K7 s. 1663–1664]]. Alternative drug routes are a peripheral vein or the endotracheal tube [[K7 s. 1663]]. Although cannulating one of the umbilical arteries allows continuous monitoring of blood pressure, blood gases and oxygenation, it is technically more difficult; air must never be given into either the artery or the vein [[K7 s. 1663]].</p>

  <p>About <strong>two thirds</strong> of premature babies requiring resuscitation are hypovolaemic at birth; the diagnosis is made by physical examination and a poor response to resuscitation, and because blood pressure correlates with intravascular volume it is measured routinely (normal value <code>50/25 mm Hg</code> in a <code>1–2 kg</code> baby, <code>70/40 mm Hg</code> in a baby <code>&gt;3 kg</code>) [[K7 s. 1664]]. When low blood pressure and pallor are found, volume expansion is given with <code>10 mL/kg</code> of Lactated Ringer's, normal saline or O Rh-negative blood cross-matched against the mother's blood; hypocalcaemia, hypermagnesaemia and hypoglycaemia are less common causes of hypotension [[K7 s. 1664]].</p>

  <table class="tablo kl18e-tablo">
    <thead>
      <tr>
        <th>Drug / solution</th>
        <th>Dose and rate of administration</th>
        <th>Indication and critical warning</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Adrenaline (epinephrine)</td>
        <td><code>0.01–0.03 mg/kg</code> (<code>0.1–0.3 mL/kg</code> of a 1:10 000 solution) every <code>3–5 min</code>; if there is no vascular access, via the ETT in <code>1 mL normal saline</code> [[K7 s. 1664]]</td>
        <td>Given if asystole or a spontaneous HR <code>&lt;60 beats/min</code> persists despite adequate ventilation and chest compressions [[K7 s. 1664]]</td>
      </tr>
      <tr>
        <td>Naloxone</td>
        <td><code>0.1 mg/kg IV</code> or <code>0.2 mg/kg IM</code> [[K7 s. 1664]]</td>
        <td>Reverses respiratory depression due to opioids given to the mother in the last 4 hours before delivery; it may precipitate withdrawal symptoms in babies of mothers on chronic opioids [[K7 s. 1664]]</td>
      </tr>
      <tr>
        <td>Sodium bicarbonate (<code>4.2%</code>; <code>0.5 mEq/mL</code>)</td>
        <td><code>2 mEq/kg</code>; infusion rate at most <code>1 mEq/kg/min</code> [[K7 s. 1664]]</td>
        <td>Given only when adequate ventilation has been achieved and there is severe metabolic acidosis documented by blood gas (or in prolonged resuscitation of <code>&gt;5 min</code>); rapid infusion carries a risk of hypertonicity and intracranial haemorrhage, and the UVC must not be in the liver [[K7 s. 1664]]</td>
      </tr>
      <tr>
        <td>Calcium gluconate, Glucose, Dopamine and Surfactant</td>
        <td>Ca gluconate <code>100 mg/kg</code> (CaCl2 <code>30 mg/kg</code>); <code>10% Glucose</code> <code>8 mg/kg/min</code>; Dopamine <code>5 mcg/kg/min</code>; surfactant via the ETT in RDS [[K7 s. 1664–1665]]</td>
        <td>Calcium only for documented hypocalcaemia or maternal Mg intoxication; glucose only for documented hypoglycaemia (<code>&lt;35 mg/dL</code>) [[K7 s. 1664–1665]]</td>
      </tr>
    </tbody>
  </table>

  <p>Because hypoglycaemia in the newborn (blood glucose <code>&lt;35 mg/dL</code>) can develop in up to <code>10%</code> of babies, especially those delivered by caesarean section, blood glucose must always be measured; however, because hyperglycaemia aggravates hypoxic neurological deficit, <code>10% glucose (8 mg/kg/min)</code> should be given only for documented hypoglycaemia [[K7 s. 1665]]. Similarly, calcium gluconate (<code>100 mg/kg</code>) or calcium chloride (<code>30 mg/kg</code>) should be given only for documented hypocalcaemia or when hypermagnesaemia due to maternal magnesium therapy is suspected (a hypotensive, hypotonic and vasodilated appearance) [[K7 s. 1664–1665]].</p>

  ${sekil('kl18e_ilac', 'Umbilical vein catheter and resuscitation doses by weight', [
    'The UVC tip stays just below skin level with free blood return; it is not advanced into the liver.',
    'Syringes by weight: adrenaline 0.1–0.3 mL/kg (1:10 000), volume 10 mL/kg, bicarbonate 4.2% 4 mL/kg.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18e-nonobstetrik">
  <h2>Non-obstetric surgery in pregnancy and teratogenic sensitivity</h2>
  <p class="intro">1%–2% of pregnant women require surgery during pregnancy; management focuses both on recognising acute abdominal symptoms masked by pregnancy and on protecting uteroplacental perfusion and early organogenesis.</p>

  <p>In the first trimester the most common procedure is laparoscopy; across all of pregnancy the most common general surgical procedures are appendicectomy (<code>1:1500</code> pregnancies) and cholecystectomy (<code>1:2000–10 000</code> pregnancies), and in some patients cerclage may be needed for cervical incompetence [[K7 s. 1665]]. Because the physiological effects of pregnancy alter the clinical signs of acute disease and make diagnosis difficult, patients may present with an advanced or complicated picture; the physiological burden of pregnancy also increases the risk of morbidity and mortality in the expectant mother [[K7 s. 1665]]. For the physiology of pregnancy and placental drug transfer, see <a href="#/dersler/fizyoloji/82">Physiology 82</a> and <a href="#/dersler/fizyoloji/83">Physiology 83</a>.</p>

  <p>Surgery and anaesthesia may have both early and long-term adverse effects on the fetus [[K7 s. 1665]]. Hypotension, hypovolaemia, severe anaemia, hypoxaemia and marked sympathetic activation in the expectant mother seriously impair the transfer of oxygen and nutrients through the uteroplacental circulation and predispose to intrauterine fetal asphyxia [[K7 s. 1665–1666]]. In addition, the stress of the surgical procedure and of the underlying acute disease can trigger preterm labour, especially after intra-abdominal operations adjacent to the uterus [[K7 s. 1666]]. Nevertheless, laparoscopy can be performed safely in pregnancy; providing mild–moderate maternal hyperventilation and limiting both the insufflation pressure and the duration of the procedure limit the degree of fetal acidosis [[K7 s. 1666]].</p>

  <div class="card">
    <p><strong>The three periods of teratogenic sensitivity and choice of agent:</strong></p>
    <ul>
      <li><strong>First 2 weeks:</strong> Teratogens act on the embryo on an "all-or-none" basis: they either kill it or have no effect [[K7 s. 1666]].</li>
      <li><strong>Weeks 3–8 (the most critical period):</strong> This is the stage of organogenesis; drug exposure at this time can cause major structural and developmental anomalies [[K7 s. 1666]].</li>
      <li><strong>From week 8 onwards:</strong> Organogenesis is complete and organ growth continues; although exposure usually causes only minor morphological anomalies, it can produce important physiological impairment and growth restriction [[K7 s. 1666]].</li>
      <li><strong>Teratogenicity of anaesthetics:</strong> Despite intensive study in animals, retrospective human studies have not given definitive results; although earlier concerns about the possible teratogenicity of nitrous oxide and benzodiazepines have not been confirmed, exposure to all agents should be kept to a minimum and, as the K7 authors state, only the necessary agents should be given (in the authors' practice nitrous oxide is never and benzodiazepines are rarely needed) [[K7 s. 1666]].</li>
    </ul>
  </div>

  ${sekil('kl18e_teratojen', 'Teratogen sensitivity timeline and uteroplacental oxygen flow', [
    'Weeks 0–2 all-or-none; weeks 3–8 organogenesis (most critical); after week 8 growth restriction and physiological impairment.',
    'Hypotension, hypovolaemia, hypoxaemia/anaemia and sympathetic activation impair uteroplacental oxygen transfer; in laparoscopy, pressure and duration are limited.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18e-olgu">
  <h2>Case discussion: appendicitis at 24 weeks of pregnancy and the surgical plan</h2>
  <p class="intro">The case at the end of K7 Chapter 41 of a 31-year-old woman, 24 weeks pregnant, with acute appendicitis illustrates decisions about choice of anaesthetic technique, perioperative fetal monitoring and timing of surgery.</p>

  <p>Towards the end of the second trimester (after <code>20–24 weeks of gestation</code>) most of the major physiological changes specific to pregnancy have already occurred [[K7 s. 1666]]. When feasible, regional anaesthesia is preferred over general anaesthesia to reduce the risks of pulmonary aspiration of gastric contents and failed intubation and to minimise fetal exposure to drugs [[K7 s. 1666]]. Left lateral uterine displacement must always be maintained while the patient lies supine [[K7 s. 1666]]. Total fetal drug exposure is lowest with <strong>spinal anaesthesia</strong>; moreover, spinal anaesthesia may be advantageous because, unlike epidural anaesthesia, it carries no risk of inadvertent intravascular injection or accidental intrathecal administration of large epidural doses [[K7 s. 1666–1667]].</p>

  <p>On the other hand, general anaesthesia guarantees patient comfort and, when a volatile agent is used, can even suppress preterm uterine contractions; by contrast, nitrous oxide given alone, without a halogenated anaesthetic, has been reported to reduce uterine blood flow [[K7 s. 1667]]. Although regional anaesthesia is preferred in most cases, the method should be individualised according to the patient, the anaesthetist and the nature of the surgery: <strong>spinal anaesthesia</strong> is usually sufficient for open appendicectomies, whereas <strong>general anaesthesia</strong> is suitable for all laparoscopic procedures, including laparoscopic appendicectomy [[K7 s. 1667]].</p>

  <div class="card">
    <p><strong>Perioperative monitoring, timing of surgery and controlled hypotension:</strong></p>
    <ul>
      <li><strong>Special monitoring (≥24 weeks):</strong> In a woman with a pregnancy of <code>24 weeks</code> or more, in addition to standard monitors, fetal heart rate and uterine activity should be monitored with Doppler and a tocodynamometer just before surgery and during recovery from anaesthesia [[K7 s. 1667]]. When regular, organised uterine contractions are detected, early treatment with a β-adrenergic agonist such as ritodrine usually stops preterm labour; magnesium sulphate and oral or rectal indomethacin can also be used as tocolytics [[K7 s. 1667]].</li>
      <li><strong>Timing of elective vs semi-elective surgery:</strong> In pregnancy all elective operations should be deferred until <strong>6 weeks after delivery</strong>, and routinely only operations to address an immediate, direct threat to the mother or fetus should be performed [[K7 s. 1667]]. The timing of semi-elective or urgent procedures for conditions such as cancer, heart valve disease or intracranial aneurysm is individualised to balance the threat to maternal health against fetal well-being [[K7 s. 1667]].</li>
      <li><strong>Controlled hypotension and cardiopulmonary bypass:</strong> In controlled (deliberate) hypotensive anaesthesia to reduce blood loss in extensive cancer surgery, nitroprusside, glyceryl trinitrate and hydralazine have been used in pregnancy without apparent fetal compromise; however, high doses and prolonged <strong>nitroprusside</strong> infusions should be avoided because the immature fetal liver may have limited capacity to metabolise the cyanide breakdown product [[K7 s. 1667]]. Cardiopulmonary bypass has also been performed successfully in pregnant women [[K7 s. 1667]].</li>
    </ul>
  </div>

  <p class="atlas-not"><strong>Atlas note:</strong> While K7 stresses deferring all elective surgery until 6 weeks after delivery, for semi-elective procedures that cannot be deferred the second trimester, when the 3–8-week period of organogenesis has passed, is regarded in practice as the safest window.</p>

  ${sekil('kl18e_apandisit', 'Appendicitis in pregnancy: timing, technique, monitoring and tocolysis decisions', [
    'Defer elective surgery until 6 weeks after delivery; spinal for open appendicectomy, general anaesthesia for laparoscopy; left uterine displacement when supine.',
    'At ≥24 weeks, Doppler FHR + tocodynamometer before surgery and in recovery; ritodrine, MgSO4 or indomethacin for regular contractions.'
  ])}
  ${sekil('kl18e_lud_res', 'Left uterine displacement and Doppler–toco monitoring in a 24-week pregnancy', 'Shift to the left with a wedge under the right hip, fundus at umbilical level, and a tocodynamometer and Doppler FHR probe on the abdomen. [[K7 s. 1666–1667]]')}
</section>

<section class="wrap blk ders-sec" id="kl18e-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">3 five-statement T/F questions based on the topics of fetal–neonatal resuscitation and non-obstetric surgery in pregnancy in K7 Chapter 41.</p>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18e-1"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18e-2"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18e-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl18e-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <p><strong>Scenario.</strong> A 30-year-old patient with a 26-week pregnancy is taken for emergency laparoscopic appendicectomy with a diagnosis of acute appendicitis. On pre-operative assessment she has mild tachycardia and the other systems are unremarkable. Before surgery the FHR is 140 beats/min and reactive.</p>
    <p><strong>Question.</strong> Summarise the main risks of non-obstetric surgery in pregnancy for the fetus, the anaesthetic technique and the ventilation/positioning management for laparoscopic appendicectomy in this patient, and the resuscitation steps in the first 60 seconds if the baby is born preterm.</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Timing of surgery and fetal risks:</strong> Although elective operations are deferred until the 6th postpartum week, acute appendicitis poses a maternal and fetal threat and is therefore operated on urgently [[K7 s. 1667]]. The teratogenic period of organogenesis (weeks 3–8) has passed; however, maternal hypotension, hypovolaemia, anaemia, hypoxaemia and sympathetic activation can impair uteroplacental transfer and trigger fetal asphyxia and preterm labour [[K7 s. 1665–1666]].</li>
    <li><strong>Anaesthetic technique and management of laparoscopy:</strong> Although spinal is preferred for open appendicectomy, general anaesthesia is suitable for laparoscopic appendicectomy [[K7 s. 1667]]. Left uterine displacement is applied in the supine position; to limit fetal acidosis, mild–moderate maternal hyperventilation is provided, insufflation pressure and duration are limited, and unnecessary N2O/benzodiazepines are avoided [[K7 s. 1666]].</li>
    <li><strong>Special perioperative monitoring (≥24 weeks):</strong> Doppler FHR and tocodynamometer monitoring is performed just before surgery and during recovery from anaesthesia; if regular contractions begin, tocolysis is given with a β-agonist (ritodrine), MgSO4 or oral/rectal indomethacin [[K7 s. 1667]].</li>
    <li><strong>Resuscitation steps for the preterm newborn:</strong> A separate team warms the newborn under a radiant warmer, dries the baby and positions the airway with a 2.5 cm towel roll under the shoulders; if there is apnoea or HR &lt;100/min, PPV is started with 100% O2 at 30–60/min (first ≤40, then ≤30 cm H2O); if HR is &lt;60/min after 30 s of PPV, two-thumb chest compressions at a 3:1 ratio are given, and if needed adrenaline 0.01–0.03 mg/kg + 10 mL/kg fluid [[K7 s. 1656, 1660–1664]].</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> In the exam, state clearly the time relationship of Early (Type I), Late (Type II) and Variable (Type III) decelerations on the FHR to the uterine contraction, and the neonatal ETT depth formula (6 cm + weight in kg).</div>
  <div class="note plain"><b>Follow-up questions.</b> The examiner may ask why glucose infusion in a preterm baby should be given only for documented hypoglycaemia (&lt;35 mg/dL), or why the umbilical vein catheter should not be pushed in deeply.</div>
</section>

<section class="wrap blk ders-sec" id="kl18e-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Fetal resuscitation begins with intrauterine LUD, O2, fluid/ephedrine and reducing oxytocin; FHR alone gives a <code>35%–50%</code> false-positive rate, and late decelerations with loss of variability and a scalp <code>pH &lt;7.20</code> require urgent delivery [[K7 s. 1651–1655]].</li>
    <li>Apgar <code>8–10</code> needs only light stimulation and a check for atresia; meconium is seen in <code>10%–12%</code> of deliveries, the risk of pneumothorax rises to <code>10%</code> with meconium aspiration, and current evidence questions routine tracheal suctioning even in the depressed baby [[K7 s. 1658–1659]].</li>
    <li>When PPV is indicated, <code>100% O2</code> is given at <code>30–60/min</code> (≤30 cm H2O); ETT sizes are <code>2.5/3.0/3.5 mm</code>, depth is <code>6 + weight in kg (depth in cm)</code>, and the chest compression ratio is <code>3:1</code> (stopped when HR &gt;80) [[K7 s. 1660–1663]].</li>
    <li>The UVC is kept just below skin level; <code>10 mL/kg</code> is given for hypovolaemia in the premature baby and <code>0.01–0.03 mg/kg adrenaline</code> for asystole; glucose is given only for documented hypoglycaemia (<code>&lt;35 mg/dL</code>) and bicarbonate only for severe acidosis (≤1 mEq/kg/min) [[K7 s. 1663–1665]].</li>
    <li>Teratogenic sensitivity is highest in <code>weeks 3–8</code>; elective surgery is deferred until the 6th week after delivery, and for appendicectomy spinal anaesthesia is preferred when open and general anaesthesia + LUD + low insufflation pressure when laparoscopic [[K7 s. 1666–1667]].</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="18e"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/18d">← Previous: Complicated pregnancy: pre-eclampsia/HELLP, antepartum–postpartum haemorrhage and AFE</a>
    <a href="#/dersler/klinik/19a">Next: Paediatric anatomical–physiological development and pharmacological differences →</a>
  </nav>
</section>

`,
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl18e-1'] = soru(
    1,
    'Which of the following statements about fetal heart rate (FHR) monitoring and intrauterine resuscitation are true?',
    'K7 Chapter 41 · Obstetric anaesthesia',
    [
      {
        t: 'Early (Type I) decelerations reflect placental insufficiency and begin after the peak of the contraction.',
        d: false,
        n: 'False. An early deceleration is a vagal response to head compression/neck stretching, is the mirror image of the contraction and is usually not associated with distress; placental insufficiency and a fall after the peak are features of a late (Type II) deceleration [[K7 s. 1652–1653]].'
      },
      {
        t: 'If late (Type II) decelerations are accompanied by complete loss of baseline variability, this indicates severe decompensation and the need for immediate delivery.',
        d: true,
        n: 'True. In late decelerations due to placental insufficiency, complete loss of variability is a poor prognostic sign and requires immediate delivery [[K7 s. 1652–1653]].'
      },
      {
        t: 'The false-positive rate of FHR monitoring alone in predicting fetal compromise is below 5%.',
        d: false,
        n: 'False. FHR monitoring alone has a high false-positive rate of 35%–50%; therefore it can be supported by additional data such as fetal scalp pH [[K7 s. 1651, 1655]].'
      },
      {
        t: 'Variable (Type III) decelerations are associated with umbilical cord compression; if FHR falls below 60/min or bradycardia lasts longer than 60 s, these decelerations are typically associated with fetal asphyxia.',
        d: true,
        n: 'True. Variable decelerations are due to cord compression and are associated with fetal asphyxia when FHR falls below 60 beats/min, bradycardia lasts >60 s or bradycardia recurs over >30 min [[K7 s. 1654–1655]].'
      },
      {
        t: 'A fetal scalp blood pH above 7.20 is an absolute indication for urgent operative caesarean delivery.',
        d: false,
        n: 'False. A scalp pH >7.20 is usually associated with a vigorous, active neonate; the threshold requiring operative delivery is a pH <7.20 [[K7 s. 1655]].'
      }
    ]
  );

  VERI.sorular['kl18e-2'] = soru(
    2,
    'Which of the following statements about neonatal resuscitation, intubation, chest compressions and neonatal drugs are true?',
    'K7 Chapter 41 · Obstetric anaesthesia',
    [
      {
        t: 'After positive pressure ventilation, the correct depth of the endotracheal tube at the lip is generally equal to 6 cm plus the baby\'s weight in kilograms.',
        d: true,
        n: 'True. The ETT "tip-to-lip" depth is typically calculated as 6 cm + weight (kg), and a 2.5 mm tube is used for <1 kg, 3.0 mm for 1–2 kg and 3.5 mm for >2 kg [[K7 s. 1660–1661]].'
      },
      {
        t: 'The tip of the umbilical vein catheter (3.5F or 5F) should be advanced to the level of the liver so that drugs reach the liver directly.',
        d: false,
        n: 'False. The tip should be just below skin level and give free blood return; advancing the catheter too far can cause direct liver damage with hypertonic solutions [[K7 s. 1663–1664]].'
      },
      {
        t: 'In premature neonates, a high-dose glucose infusion should be started routinely without measuring blood glucose, to prevent hypoxic neuronal deficit.',
        d: false,
        n: 'False. Because hyperglycaemia worsens hypoxic neurological deficits, glucose (10% at 8 mg/kg/min) is given only for documented hypoglycaemia (<35 mg/dL) [[K7 s. 1665]].'
      },
      {
        t: 'Severely depressed neonates with an Apgar score of 0–2 recorded 1 minute after birth should be intubated immediately and given chest compressions if necessary.',
        d: true,
        n: 'True. Apgar 5–7 is the stimulation + O2 group, 3–4 mask PPV, and 0–2 immediate intubation (± compressions) [[K7 s. 1660]].'
      },
      {
        t: 'To reverse neonatal respiratory depression due to opioids given to the mother in the last 4 hours before delivery, naloxone 0.1 mg/kg IV or 0.2 mg/kg IM can be given.',
        d: true,
        n: 'True. These doses are given in the book; in babies of mothers on chronic opioids, however, naloxone can precipitate withdrawal symptoms [[K7 s. 1664]].'
      }
    ]
  );

  VERI.sorular['kl18e-3'] = soru(
    3,
    'Which of the following statements about non-obstetric surgery in pregnancy, periods of teratogenic sensitivity and case management are true?',
    'K7 Chapter 41 · Obstetric anaesthesia',
    [
      {
        t: 'Teratogen exposure in the first 2 weeks of intrauterine life typically causes only minor morphological anomalies.',
        d: false,
        n: 'False. The first 2 weeks are the all-or-none period, weeks 3–8 are the most critical period of organogenesis, and after week 8 is the period of growth/physiological impairment [[K7 s. 1666]].'
      },
      {
        t: 'If laparoscopy is to be performed during pregnancy, mild–moderate maternal hyperventilation and limiting the insufflation pressure and duration reduce fetal acidosis.',
        d: true,
        n: 'True. Laparoscopy can be performed safely in pregnancy and these measures limit the degree of fetal acidosis [[K7 s. 1666]].'
      },
      {
        t: 'General anaesthesia is a suitable technique for laparoscopic appendicectomy; for open appendicectomy, spinal anaesthesia is usually sufficient.',
        d: true,
        n: 'True. Spinal anaesthesia is usually sufficient for open appendicectomies, whereas general anaesthesia is suitable for laparoscopic procedures, including laparoscopic appendicectomy [[K7 s. 1667]].'
      },
      {
        t: 'All elective surgery should be deferred until 6 weeks after delivery; at 24 weeks of gestation or later, FHR and uterine activity should be monitored before emergency surgery and during recovery.',
        d: true,
        n: 'True. Elective surgery is deferred until 6 weeks after delivery; in a pregnancy of ≥24 weeks, pre-operative and recovery monitoring is done with Doppler and a tocodynamometer [[K7 s. 1667]].'
      },
      {
        t: 'When controlled hypotensive anaesthesia is needed in pregnancy, a high-dose, prolonged sodium nitroprusside infusion is the first choice because it is rapidly cleared by the fetal liver.',
        d: false,
        n: 'False. Because the immature fetal liver may have difficulty metabolising the cyanide breakdown product, high-dose and prolonged nitroprusside infusions are avoided [[K7 s. 1667]].'
      }
    ]
  );
})();
