(function () {
  'use strict';

  VERI.sorular = VERI.sorular || {};

  function sekil(id, baslik, ekstra) {
    const ic = Array.isArray(ekstra)
      ? `<p class="viz-alt-metin">${baslik}:</p><ul>${ekstra.map((m) => `<li>${m}</li>`).join('')}</ul>`
      : `<p class="viz-alt-metin">${ekstra || baslik}</p>`;
    return `<div class="viz"><div class="viz-baslik">${baslik}</div><div data-viz="${id}">${ic}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  }

  SAYFALAR['dersler/klinik/19b'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 19 · Lesson 19b',
    baslik: 'Paediatric risk, preoperative preparation, induction and airway',
    lede: 'Mechanisms of cardiac arrest in the POCA registry, management of URTI and heart murmurs, 2-4-6 fasting, premedication, preductal/capnography monitoring, inhalational/IV induction, tibial IO route, ETT/LMA sizing and paediatric ventilation.',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">
  <a href="#/dersler/klinik/19b" data-scroll="kl19b-risk">POCA and anaesthetic risk</a>
  <a href="#/dersler/klinik/19b" data-scroll="kl19b-preop">Preoperative preparation and URTI</a>
  <a href="#/dersler/klinik/19b" data-scroll="kl19b-monit">Monitoring and glucose</a>
  <a href="#/dersler/klinik/19b" data-scroll="kl19b-induksiyon">Induction and vascular access</a>
  <a href="#/dersler/klinik/19b" data-scroll="kl19b-entubasyon">Intubation, circuits and maintenance</a>
  <a href="#/dersler/klinik/19b" data-scroll="kl19b-p1">Part I</a>
  <a href="#/dersler/klinik/19b" data-scroll="kl19b-p2">Part II</a>
  <a href="#/dersler/klinik/19b" data-scroll="kl19b-ozet">Summary</a>
</nav>

<section class="wrap blk ders-sec" id="kl19b-risk">
  <h2>Paediatric anaesthetic risk, POCA data and neurotoxicity</h2>
  <p class="intro">The Pediatric Perioperative Cardiac Arrest (POCA) Registry, by examining millions of paediatric anaesthetics given since 1994, has revealed the main causes of perioperative arrest in children, the most vulnerable age group and the early warning signs.</p>

  <p>Among the <code>289</code> perioperative cardiac arrests reviewed, anaesthesia care was found to have contributed directly in <code>150</code>, and the risk of anaesthesia-related cardiac arrest in paediatric anaesthesia was calculated as approximately <strong><code>1.4 per 10,000</code></strong> [[K7 s. 1689]]. <code>33%</code> of the patients who had a cardiac arrest were in the apparently healthy ASA physical status class <code>1</code> or <code>2</code>; this finding highlights the need for vigilance even in children of low ASA physical status [[K7 s. 1689]]. <strong><code>55%</code> of all anaesthesia-related arrests occurred in infants</strong>, and the highest-risk group is <strong>neonates <code>under 1 month</code></strong> [[K7 s. 1689]]. Overall mortality after arrest is <code>26%</code>; permanent injury developed in <code>6%</code> of patients, while in the majority (<code>68%</code>) either no injury remained or only temporary injury was reported [[K7 s. 1689]]. As in adults, increased mortality is closely related to an ASA class of <code>3</code> or above and to emergency surgery: mortality is <code>4%</code> in ASA 1–2 patients but rises to <strong><code>37%</code></strong> in ASA 3–5 patients [[K7 s. 1689]].</p>

  <p>The great majority of cardiac arrests occurred during <strong>anaesthetic induction</strong>, and <strong>bradycardia, hypotension and low SpO2</strong> were often observed as precursor warning signs before progression to arrest [[K7 s. 1689]]. In the POCA data the most common cause of arrest was <strong>drug-related</strong> events (Figure 42–2: drug 37%, cardiovascular 21%, respiratory 20%, equipment 7%, other 4%) [[K7 s. 1689–1690]]. Cardiovascular depression due to <strong>halothane</strong>, used alone or combined with other agents, was held responsible for <strong>two-thirds</strong> of all drug-related arrests [[K7 s. 1689]]. Another <code>9%</code> of drug-related arrests were due to accidental intravascular injection of local anaesthetic, and most of these cases developed <strong>despite negative aspiration being obtained before the caudal injection attempt</strong> [[K7 s. 1689]]. These studies await replication in modern practice, where halothane is rarely used and regional blocks are widespread [[K7 s. 1689]].</p>

  <p>In most arrests attributed to cardiovascular mechanisms no clear trigger was identified, but more than <code>50%</code> of these cases had underlying <strong>congenital heart disease</strong>; where a cause could be identified, the picture was most often associated with haemorrhage, transfusion, or inadequate or inappropriate fluid therapy [[K7 s. 1689]]. The respiratory injury mechanisms are, in descending order of frequency, <strong>laryngospasm</strong> (mostly during induction), <strong>airway obstruction</strong> and <strong>difficult intubation</strong>; in nearly all arrests due to airway obstruction or difficult intubation, the patient had at least one significant underlying disease [[K7 s. 1690]]. The most common equipment-related cause of cardiac arrest is <strong>central venous catheterisation</strong> procedures leading to pneumothorax, haemothorax or cardiac tamponade [[K7 s. 1690]].</p>

  <p>In recent years, whether general anaesthetic agents are toxic to the developing brain of infants and young children has generated intense scientific interest and public concern [[K7 s. 1690]]. Although data from animal experiments are consistently worrying with regard to neurotoxicity, current clinical studies have not demonstrated permanent adverse neurodevelopmental outcomes comparable to those in animal models [[K7 s. 1690]]. Developments in this field can be followed through the <strong>SmartTots</strong> initiative run by the International Anesthesia Research Society [[K7 s. 1690]]. In addition, it should be remembered that children have a higher risk of developing <strong>malignant hyperthermia</strong> than adults [[K7 s. 1690]].</p>

  <table class="tablo kl19b-tablo">
    <thead>
      <tr>
        <th>POCA category</th>
        <th>Frequency and example mechanism</th>
        <th>Clinical precaution</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Drug-related causes</td>
        <td>Most common group (37%); halothane CV depression accounts for 2/3 of the drug group, and IV local anaesthetic injection despite negative aspiration in caudal block for 9% [[K7 s. 1689]]</td>
        <td>Negative aspiration does not exclude intravascular injection; the studies await replication in an era of halothane-free practice and widespread regional anaesthesia [[K7 s. 1689]]</td>
      </tr>
      <tr>
        <td>Cardiovascular causes</td>
        <td>21%; the exact aetiology is unclear in most (congenital heart disease accompanies more than 50%); among those identified, bleeding, transfusion and inappropriate fluid therapy stand out [[K7 s. 1689]]</td>
        <td>Take care in the child with congenital heart disease and during bleeding–transfusion–fluid therapy [[K7 s. 1689]]</td>
      </tr>
      <tr>
        <td>Respiratory and equipment causes</td>
        <td>Respiratory 20%, equipment 7% (other 4%). Among respiratory causes, in order: induction laryngospasm, airway obstruction and difficult intubation; among equipment causes, pneumothorax, haemothorax and tamponade due to central venous catheterisation are most common [[K7 s. 1690]]</td>
        <td>In arrest due to obstruction/difficult intubation there is almost always a major comorbidity; ultrasound should be used for IJV catheters [[K7 s. 1690, 1695]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19b_poca', 'POCA Registry: profile of paediatric perioperative cardiac arrest', [
    'Anaesthesia-related arrest risk ~1.4/10,000 (33% ASA 1–2); 55% of cases are infants (<1 month highest risk), overall mortality 26% (ASA 1–2 4% vs ASA 3–5 37%).',
    'Arrests occur most often at induction (preceded by bradycardia, hypotension, ↓ SpO2); halothane CV depression (2/3 of the drug group) and IV LA after negative aspiration in caudal block (9%) stand out.',
    'Among respiratory causes, in order: laryngospasm, obstruction and difficult intubation; among equipment, central venous catheterisation (pneumothorax, haemothorax, tamponade) heads the list.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19b-preop">
  <h2>Preoperative assessment: interview, URTI, murmur, fasting and premedication</h2>
  <p class="intro">Preoperative preparation of children covers not only physical screening but also reducing separation anxiety, weighing the risk of a recent viral respiratory tract infection, differentiating heart murmurs, and flexible yet safe fasting and premedication protocols.</p>

  <p>During the <strong>preoperative interview</strong>, children’s level of fear varies with age, past experience and maturity; unlike adults, who are generally anxious about the possibility of disability or death, children who can express their fears are basically concerned about <strong>pain and separation from their parents</strong> [[K7 s. 1691]]. An age-appropriate brochure, video or tour of the operating theatre reassures both child and parents; if time permits, handing the anaesthetic mask to the child and turning it into a game, like a mask used by astronauts, and explaining in age-appropriate language what will happen reduces the unfamiliarity of the process [[K7 s. 1691]]. In some centres parents are allowed to be with the child in the induction room or during preparation, and this approach gives a marked calming effect, especially in repeated procedures such as intrathecal chemotherapy [[K7 s. 1691]]. Some children’s hospitals have special induction rooms right next to the operating theatres to allow parental participation and a quieter induction environment; however, in busy day-case and same-day-admission surgical lists, where enough time may not be available for the family and child, sedative premedication provides important support [[K7 s. 1691]].</p>

  <p>A <strong>recent upper respiratory tract infection (URTI)</strong> is a very common clinical dilemma in childhood [[K7 s. 1691]]. When fever, cough, sore throat and nasal discharge are present, one should try to distinguish whether the aetiology is a viral infection or allergic or vasomotor rhinitis [[K7 s. 1691]]. A viral URTI within the <strong><code>2–4 weeks</code></strong> before general anaesthesia and endotracheal intubation markedly increases the <strong>risk of perioperative wheeze <code>10-fold</code></strong> and the <strong>risk of laryngospasm <code>5-fold</code></strong>, as well as the likelihood of hypoxaemia and atelectasis [[K7 s. 1691]]. The risk is higher still if there is especially severe cough, high fever or a family history of reactive airway disease [[K7 s. 1691]]. On the other hand, since children can have a mild URTI almost every month, it may be hard to find a completely infection-free surgical window; the decision to postpone should therefore be made according to the severity of URTI symptoms, the urgency of surgery and coexisting diseases [[K7 s. 1691]]. If a child with a URTI is to be operated on, it is recommended to premedicate with an anticholinergic or inhaled salbutamol, to avoid endotracheal intubation where possible (for example, preferring an LMA in a suitable case), to humidify the inspired gases, and to plan a longer than usual observation period in the post-anaesthesia care unit [[K7 s. 1692]].</p>

  <p><strong>Laboratory tests and heart murmurs:</strong> In healthy children undergoing minor procedures, very few routine preoperative laboratory tests are cost-effective; in some paediatric centres none are requested, but this places on the anaesthetist, surgeon and paediatrician the responsibility of selecting the clinical indication correctly [[K7 s. 1692]]. In more than <strong><code>30%</code></strong> of normal children one finds <strong>innocent murmurs</strong>, which are typically soft, short systolic ejection murmurs and do not radiate: those at the upper left sternal border are due to flow across the pulmonary valve (pulmonary ejection), while those at the lower left sternal border are due to flow from the left ventricle into the aorta (<strong>Still’s vibratory murmur</strong>) [[K7 s. 1692]]. In contrast, newly detected murmurs, especially in infancy, must be assessed carefully; if the patient is symptomatic (feeding difficulty, failure to thrive, easy fatigability), or if the murmur is loud, harsh, holosystolic, diastolic or widely radiating, or if the pulses are bounding/markedly weak, paediatric cardiology consultation and echocardiography should be requested [[K7 s. 1692]].</p>

  <p><strong>Principles of preoperative fasting and premedication:</strong> Because children are more prone to dehydration than adults, fluid restrictions have historically been kept more flexible; even so, the finding of a low gastric pH (<code>&lt;2.5</code>) and a relatively high residual volume in children brought to surgery has shown that the aspiration risk (approximately <code>1:1000</code>) should not be underestimated [[K7 s. 1692]]. However, there is no evidence that prolonged fasting reduces aspiration risk; on the contrary, a lower residual volume and higher gastric pH have been found in children who took clear fluids a few hours before induction [[K7 s. 1692]]. In healthy neonates, infants and children, the ASA fasting times are <code>2 hours</code> for clear fluids, <code>4 hours</code> for breast milk and <code>6 hours</code> for formula, milk or a light meal; however, these recommendations do not apply to patients with delayed gastric emptying or at risk of aspiration, and the level of direct clinical evidence is limited [[K7 s. 1693]]. For premedication, in children with marked separation anxiety the oral route is the least traumatic option, though <code>20–45 minutes</code> must be allowed for effect; in contrast, sedative premedication is generally avoided in neonates and in infants in poor general condition [[K7 s. 1693]]. Atropine, formerly given orally, IM or rectally to prevent bradycardia and accumulation of secretions, reduces induction hypotension especially in infants <code>younger than 3 months</code> and prevents obstruction of small airways in those with a URTI or receiving ketamine; however, in current practice it is mostly given IV during induction [[K7 s. 1693]].</p>

  <table class="tablo kl19b-tablo">
    <thead>
      <tr>
        <th>Preoperative area</th>
        <th>Basic rule, duration or dose</th>
        <th>Clinical detail and exception</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Preoperative fasting (ASA)</td>
        <td>Clear fluids: <code>2 h</code> · Breast milk: <code>4 h</code> · Formula / fluids / light meal: <code>6 h</code> [[K7 s. 1693]]</td>
        <td>Even though paediatric aspiration is ~<code>1:1000</code> and basal gastric pH is low (<code>&lt;2.5</code>), prolonged fasting does not reduce the risk; clear fluids a few hours earlier give a lower residual volume and higher pH (applies to healthy children) [[K7 s. 1692–1693]]</td>
      </tr>
      <tr>
        <td>Oral / Intranasal sedation</td>
        <td>Oral midazolam: <code>0.3–0.5 mg/kg</code> (max <code>15 mg</code>) · Intranasal dexmedetomidine: <code>1–2 mcg/kg</code> (or IN midazolam) [[K7 s. 1693]]</td>
        <td>Oral midazolam is atraumatic but needs <code>20–45 min</code> for effect; in inpatients, low-dose oral midazolam + oral ketamine (<code>4–6 mg/kg</code>) can be combined [[K7 s. 1693]]</td>
      </tr>
      <tr>
        <td>IM / Rectal / Transmucosal</td>
        <td>IM midazolam: <code>0.1–0.15 mg/kg</code> (max <code>10 mg</code>) or IM ketamine <code>2–3 mg/kg</code> + atropine <code>0.02 mg/kg</code> [[K7 s. 1693]]</td>
        <td>Rectal midazolam (<code>0.5–1 mg/kg</code>, max <code>20 mg</code>) or 10% rectal methohexital (<code>25–30 mg/kg</code>) can be given in the mother’s lap; fentanyl lollipop (<code>5–15 mcg/kg</code>): the level continues to rise intraoperatively and contributes to postoperative analgesia [[K7 s. 1693]]</td>
      </tr>
      <tr>
        <td>Anticholinergic (Atropine)</td>
        <td>Oral <code>0.05 mg/kg</code>, IM, rectal or, in current practice, IV at induction [[K7 s. 1693]]</td>
        <td>In neonates and infants <code>&lt;3 months</code> it reduces induction hypotension and secretion obstruction (especially with URTI and ketamine); sedative premedication is generally not given to neonates and sick infants [[K7 s. 1693]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19b_preop', 'Preoperative assessment: decisions about URTI, heart murmurs, fasting and premedication', [
    'A viral URTI in the last 2–4 weeks increases the risk of wheeze 10-fold and the risk of laryngospasm 5-fold; if anaesthesia is to be given, use an anticholinergic/salbutamol, a tubeless technique and humidified gas.',
    'Innocent murmurs occur in >30% of children (pulmonary ejection or Still’s); symptoms or a harsh/holosystolic/diastolic murmur require echo; the ASA fasting rule is 2–4–6 hours.',
    'Sedative premedication is not given to neonates and sick infants; the main options in older children are oral midazolam (0.3–0.5 mg/kg, 20–45 min) and intranasal dexmedetomidine (1–2 mcg/kg).'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19b-monit">
  <h2>Paediatric monitoring, capnography errors, temperature and glucose</h2>
  <p class="intro">Children require the same basic types of monitor as adults. Their small size calls for age-specific approaches to sidestream capnography sampling, preductal arterial line and pulse oximeter placement, temperature control and hypoglycaemia thresholds.</p>

  <p>In paediatric patients, alarm limits (for example for heart rate) should be set according to the patient’s age, small ECG electrodes that do not intrude into the surgical field should be chosen, and a cuff of a size suitable for the patient’s arm circumference should be used; correctly sized noninvasive blood pressure monitors are reliable in infants and children [[K7 s. 1694]]. In uncooperative children, the monitors sometimes have to be attached immediately after anaesthetic induction has begun [[K7 s. 1694]]. The <strong>precordial or oesophageal stethoscope</strong> is an inexpensive and valuable way to monitor heart rate and heart sound quality continuously and to assess airway patency by listening to breath sounds [[K7 s. 1694]].</p>

  <p>Because hypoxaemia and inadequate ventilation are leading causes of perioperative morbidity and mortality in children, <strong>pulse oximetry and capnography</strong> are of critical importance [[K7 s. 1694]]. In neonates, to reflect arterial oxygenation proximal to the ductus arteriosus, the pulse oximeter probe should preferably be placed in the <strong>preductal region (right hand or earlobe)</strong> [[K7 s. 1694]]. End-tidal CO2 monitoring helps assess ventilation, detect changes in cardiac output, check tracheal tube position and identify malignant hyperthermia early; however, <em>mainstream</em> analysers are generally less accurate in children below <code>10 kg</code> [[K7 s. 1694]]. Even with aspirating (<em>sidestream</em>) capnographs, <strong>inspired (baseline) CO2 may appear falsely high and expired (peak) CO2 falsely low</strong> [[K7 s. 1694]]. To minimise this measurement error, the sampling port should be placed as close as possible to the distal tip of the endotracheal tube, the length of the sampling line should be shortened and the gas sampling flow rate should be reduced to <strong><code>100–150 mL/min</code></strong> [[K7 s. 1694]].</p>

  <p>Because children are more prone than adults to malignant hyperthermia and to intraoperative hypothermia/hyperthermia, body temperature should be monitored continuously [[K7 s. 1694]]. To reduce the risk of hypothermia, the operating theatre environment should be kept at least <strong><code>26°C</code></strong> or warmer, inspired gases should be warmed and humidified, warming blankets and lamps should be used and all IV/irrigation fluids should be warmed; although these measures are vital in the neonate, care must also be taken against the burns and hyperthermia that overheating can cause [[K7 s. 1694]].</p>

  <p>The decision for invasive monitoring requires careful clinical judgement and technical experience [[K7 s. 1694]]. Air bubbles must be meticulously cleared from all pressure-measurement lines; only very small-volume flushes should be given to prevent air embolism, inadvertent heparinisation or fluid overload [[K7 s. 1695]]. Because of its preductal position, reflecting the oxygen content of the carotid and retinal arteries, the <strong>right radial artery</strong> is most often chosen for arterial cannulation in the neonate; in very small neonates the femoral artery is a suitable alternative, the left radial or both dorsalis pedis arteries can also be used, and in critically ill patients an existing umbilical artery catheter can be left in place [[K7 s. 1695]]. For central venous catheters the internal jugular and subclavian routes are preferred; <strong>ultrasound</strong> must always be used when placing an internal jugular catheter, and ultrasound guidance should also be used for arterial cannulation [[K7 s. 1695]]. Although urine output is an important indicator of intravascular volume and cardiac output, it is neither a sensitive nor a specific marker; noninvasive stroke volume monitors are only now being tried in small children [[K7 s. 1695]]. In critically ill infants and children undergoing major surgery or receiving blood transfusion, frequent sampling of arterial blood gases, haemoglobin, serum potassium and ionised calcium levels directly guides treatment [[K7 s. 1695]].</p>

  <div class="card">
    <p><strong>Age-specific urgent hypoglycaemia thresholds and critical blood sampling:</strong></p>
    <ul>
      <li><strong>Risk groups:</strong> Blood glucose should be measured frequently in premature infants, small-for-gestational-age (SGA) infants, neonates receiving total parenteral nutrition (TPN) and infants of diabetic mothers [[K7 s. 1695]].</li>
      <li><strong>Treatment thresholds:</strong> Hypoglycaemia requiring immediate treatment is <code>&lt;30 mg/dL</code> in neonates, <code>&lt;40 mg/dL</code> in infants and <code>&lt;60 mg/dL</code> in older children (<code>&lt;80 mg/dL</code> in adults) [[K7 s. 1695]].</li>
      <li><strong>Major surgery and transfusion:</strong> In critically ill children, frequent monitoring of arterial blood gas, haemoglobin, potassium and ionised calcium is vital [[K7 s. 1695]].</li>
    </ul>
  </div>

  ${sekil('kl19b_monit', 'Paediatric monitoring, capnography errors and metabolic protection', [
    'In neonates, use preductal sites for SpO2 monitoring (right hand or ear) and arterial cannulation (right radial artery); the theatre must be ≥26°C and all fluids/gases warmed (burn warning).',
    'Mainstream capnography is inaccurate in children weighing <10 kg; to correct the falsely high baseline and falsely low peak CO2 in sidestream, a short line + distal sampling + 100–150 mL/min flow are needed.',
    'Hypoglycaemia treatment thresholds are neonate <30, infant <40, child <60 mg/dL; the IJV catheter is placed under ultrasound and small flushes are used in pressure lines.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19b-induksiyon">
  <h2>Anaesthetic induction and difficult vascular access / intraosseous access</h2>
  <p class="intro">In children the induction method is chosen according to the presence of vascular access, level of cooperation and aspiration risk; in patients with needle phobia, inhalational induction with sevoflurane is standard, while in an emergency the tibial intraosseous route saves lives.</p>

  <p>General anaesthesia is mostly induced by an intravenous or inhalational technique; induction with <strong>intramuscular ketamine (<code>5–10 mg/kg</code>)</strong> is generally limited to special situations such as patients who cannot cooperate, have intellectual disability or have autism [[K7 s. 1695]]. In children who have a working IV cannula or who allow awake venous access, <strong>intravenous induction</strong> is preferred: it provides ready access for emergency drugs and allows rapid induction in a child at risk of aspiration [[K7 s. 1695–1696]]. Before venous access, <strong>EMLA cream</strong> can reduce pain but requires at least <code>30–60 minutes</code> of skin contact to be effective; even so, it does not completely remove the stress in children who fear seeing the needle, and it may be hard to predict in which limb a vein will be found [[K7 s. 1695–1696]]. For IV induction, as in adults, <strong>propofol (<code>2–3 mg/kg</code>)</strong> followed by a nondepolarising muscle relaxant or suxamethonium (with routine prior atropine) can be given; a very common alternative in paediatrics is intubation without a muscle relaxant using a combination of propofol, lidocaine and an opioid (alone or together with an inhalational agent), and no muscle relaxant is needed to insert an LMA either [[K7 s. 1696]]. In critically ill neonates and small infants, or those with a possible difficult airway, <strong>awake or sedated-awake intubation</strong> under topical anaesthesia should be considered for emergency procedures [[K7 s. 1696]].</p>

  <p><strong>Inhalational induction</strong> is the route of choice in most children who arrive in the operating theatre without an IV cannula and fear needles [[K7 s. 1696]]. In children sedated and made drowsy with oral midazolam, an induction that goes unnoticed (<strong><em>steal induction</em></strong>) is much easier to carry out [[K7 s. 1696]]. The gases can be blown over the face, a food flavour such as orange oil can be dripped into the mask, the child can be allowed to sit at the start of induction, and specially shaped paediatric masks are chosen to reduce dead space [[K7 s. 1696]]. Because neonates and most small infants are obligate nasal breathers, they obstruct easily; an <strong>oral airway</strong> is used to support the large tongue, whereas <strong>nasal airways are avoided</strong> because they can traumatise the small nostrils and prominent adenoids, and no pressure is applied to the submandibular soft tissues when holding the mask [[K7 s. 1696–1697]].</p>

  <p>Airway equipment by age and weight (K7 Table 42–6) [[K7 s. 1697]]:</p>
  <div class="kl19b-kaydir"><table class="tablo kl19b-tablo kl19b-ekipman">
    <thead>
      <tr><th></th><th>Premature</th><th>Neonate</th><th>Infant</th><th>Toddler</th><th>Small child</th><th>Older child</th></tr>
    </thead>
    <tbody>
      <tr><td>Age</td><td>0–1 month</td><td>0–1 month</td><td>1–12 months</td><td>1–3 years</td><td>3–8 years</td><td>8–12 years</td></tr>
      <tr><td>Weight (kg)</td><td>0.5–3</td><td>3–5</td><td>4–10</td><td>8–16</td><td>14–30</td><td>25–50</td></tr>
      <tr><td>ETT (mm internal diameter)</td><td>2.5–3</td><td>3–3.5</td><td>3.5–4</td><td>4–4.5</td><td>4.5–5.5</td><td>5.5–6 (cuffed)</td></tr>
      <tr><td>ETT depth (cm, at the lips)</td><td>6–9</td><td>9–10</td><td>10–12</td><td>12–14</td><td>14–16</td><td>16–18</td></tr>
      <tr><td>Suction catheter (F)</td><td>6</td><td>6</td><td>8</td><td>8</td><td>10</td><td>12</td></tr>
      <tr><td>Laryngoscope blade</td><td>00</td><td>0</td><td>1</td><td>1.5</td><td>2</td><td>3</td></tr>
      <tr><td>Mask</td><td>00</td><td>0</td><td>0</td><td>1</td><td>2</td><td>3</td></tr>
      <tr><td>Oral airway</td><td>000–00</td><td>00</td><td>0 (40 mm)</td><td>1 (50 mm)</td><td>2 (70 mm)</td><td>3 (80 mm)</td></tr>
      <tr><td>LMA no.</td><td>—</td><td>1</td><td>1</td><td>2</td><td>2.5</td><td>3</td></tr>
    </tbody>
  </table></div>

  <p>For inhalational induction the child is usually persuaded to breathe an odourless mixture of <strong><code>70% N2O + 30% O2</code></strong>, and increments of <code>0.5%</code> of <strong>sevoflurane</strong> are added every few breaths; in cooperative children, with <code>60% N2O</code> containing <code>7–8%</code> sevoflurane, a <strong>single- or two-breath induction</strong> rapidly produces loss of consciousness [[K7 s. 1697]]. <strong>Desflurane and isoflurane</strong> are avoided at induction because of their pungent odour and because they cause frequent cough, breath-holding and laryngospasm [[K7 s. 1697]]. When sufficient depth is reached, IV access is obtained and propofol and an opioid (or a muscle relaxant) are added [[K7 s. 1697]]. Care must be taken in the excitation stage because every stimulus can trigger laryngospasm, and laryngospasm must be distinguished from simple breath-holding; continuously applied <strong><code>10 cm H2O</code> PEEP</strong> often breaks laryngospasm [[K7 s. 1697]]. If an LMA or intubation is attempted under deep sevoflurane before IV access has been obtained, <strong>IM suxamethonium (<code>4 mg/kg</code>, max <code>150 mg</code>) and IM atropine (<code>0.02 mg/kg</code>, max <code>0.4 mg</code>)</strong> must be kept ready in advance against bradycardia, cardiac depression or laryngospasm [[K7 s. 1698]]. If mask positive-pressure ventilation causes gastric distension that impairs lung expansion, the stomach should be emptied with an OG or NG tube without traumatising the delicate mucosa [[K7 s. 1698]].</p>

  <p><strong>Intravenous and intraosseous access:</strong> In infants who have spent a long time in the neonatal intensive care unit the veins may be exhausted; in healthy <code>1-year-old</code> children, thick subcutaneous fat also makes cannulation difficult, whereas after <code>the age of 2</code> obtaining venous access generally becomes easier [[K7 s. 1698]]. Thanks to its fixed anatomical position, the <strong>saphenous vein</strong> at the ankle can often be cannulated in experienced hands even if it can be neither seen nor palpated; hand transillumination and ultrasound also reveal hidden veins [[K7 s. 1698]]. In infants in whom blood transfusion is not anticipated, a <code>24 gauge</code> cannula is sufficient, and all air bubbles must be completely cleared from IV lines to prevent <strong>paradoxical air embolism</strong> through an occult patent foramen ovale (PFO) [[K7 s. 1698]]. In emergencies in which IV access is impossible, <strong>intraosseous (IO) infusion with an <code>18 gauge</code> needle</strong> into the tibial medullary sinusoids is used; this route is part of the standard trauma, ACLS and PALS protocols and allows all drugs given IV to act at nearly the same speed [[K7 s. 1698]].</p>

  ${sekil('kl19b_induksiyon', 'Paediatric induction routes, excitation precautions and emergency vascular access', [
    'If there is no IV access, sevoflurane (steal induction / 7–8% single breath) is chosen; desflurane and isoflurane are avoided at induction because of their pungent odour.',
    'For laryngospasm during the excitation stage, apply continuous PEEP of 10 cm H2O. For airway procedures under deep sevoflurane anaesthesia, have IM suxamethonium (4 mg/kg, max 150 mg) and IM atropine (0.02 mg/kg, max 0.4 mg) ready.',
    'When venous access is difficult in an infant, use the saphenous vein at the ankle, transillumination and ultrasound. Remove air bubbles from the line because an occult PFO may be present. In an emergency, establish tibial intraosseous access with an 18G needle if IV access cannot be obtained.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19b-entubasyon">
  <h2>Tracheal intubation, circuits, ventilation and maintenance</h2>
  <p class="intro">Successful paediatric intubation requires correct positioning of the prominent occiput, straight-blade laryngoscopy, selection of an age-appropriate cuffed or uncuffed tube with a 15–25 cm H2O leak test, and ventilation circuits compatible with small tidal volumes.</p>

  <p>Before the obligatory apnoea period of intubation, infants and children must always be given <strong><code>100% oxygen</code></strong>; if awake intubation is performed in neonates and infants, continuous oxygen insufflation throughout laryngoscopy helps prevent hypoxaemia [[K7 s. 1699]]. Because the infant’s prominent occiput pushes the head into flexion in the supine position, placing folded towels under the shoulders and placing the head on a doughnut-shaped pillow quickly corrects the axis; in older children, hypertrophic tonsils may obscure the laryngoscopic view [[K7 s. 1699]]. In neonates, infants and young children, <strong>straight laryngoscope blades</strong> are preferred to expose the anteriorly placed larynx [[K7 s. 1699]]. In children <code>under 5 years</code>, a tube that passes easily through the glottis may become caught at the narrowest point of the airway, the <strong>cricoid cartilage</strong>; trying to force the tube through the cricoid ring causes mucosal trauma leading to postoperative oedema, stridor, croup and obstruction [[K7 s. 1699]].</p>

  <p><strong>Endotracheal tube size, leak test and confirmation of depth:</strong> Although the uncuffed internal diameter for age is roughly estimated by the formula <code>4 + Age/4</code>, a <code>2.5–3 mm</code> tube is needed in premature neonates, <code>3–3.5 mm</code> in term neonates and approximately <code>5 mm</code> in a <code>5-year-old</code>; tubes <code>0.5 mm</code> smaller and larger than the calculated size must always be available on the anaesthetic trolley [[K7 s. 1699]]. In the past, uncuffed tubes were preferred below <code>5 years</code> out of concern for croup, whereas today many anaesthetists no longer use uncuffed tubes of <code>4.0 mm</code> and above, choosing a small (<code>5–6 mm</code>) cuffed tube in the older child, with the cuff inflated or not, and in small patients at high risk of aspiration a smaller cuffed tube with minimal inflation [[K7 s. 1699–1700]]. The correct tube size and cuff inflation are confirmed by the tube entering the larynx comfortably and a gas leak developing at a pressure of <code>15–25 cm H2O</code>; the depth formula (<code>12 + Age/2</code> cm) must always be confirmed by auscultation, and in an infant the tube tip should pass the glottis by only <code>1–2 cm</code> (alternatively, the tube can be advanced into the right main bronchus and withdrawn until breath sounds are equal) [[K7 s. 1699–1700]].</p>

  <table class="tablo kl19b-tablo">
    <thead>
      <tr>
        <th>Equipment / Parameter</th>
        <th>Formula or age threshold</th>
        <th>Confirmation and clinical application</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Uncuffed ETT internal diameter</td>
        <td>Premature: <code>2.5–3 mm</code> · Term: <code>3–3.5 mm</code> · Child: <code>4 + Age / 4</code> mm (e.g. 4 years = <code>5 mm</code>) [[K7 s. 1699]]</td>
        <td>Tubes <code>0.5 mm</code> smaller and larger than the estimate should be kept ready on the anaesthetic trolley [[K7 s. 1699]]</td>
      </tr>
      <tr>
        <td>Cuffed ETT and leak test</td>
        <td>Many centres do not use uncuffed tubes ≥<code>4.0 mm</code>; <code>5–6 mm</code> cuffed in the older child; a downsized cuffed tube in a small child at risk of aspiration [[K7 s. 1699–1700]]</td>
        <td>The tube should pass easily through the larynx and an air leak should occur at a pressure of <strong><code>15–25 cm H2O</code></strong> (if there is no leak, change the tube/deflate the cuff; an excessive leak impairs ventilation and contaminates the theatre) [[K7 s. 1699–1700]]</td>
      </tr>
      <tr>
        <td>ETT depth (lips)</td>
        <td><code>12 + Age / 2</code> cm (age formula) · In an infant it should pass the glottis by only <code>1–2 cm</code> [[K7 s. 1700]]</td>
        <td>Confirm by auscultating both lungs, or advance into the right main bronchus and withdraw until breath sounds are equal [[K7 s. 1700]]</td>
      </tr>
    </tbody>
  </table>

  <p><strong>Breathing circuits and ventilation:</strong> For details of circuit physics see the lesson <a href="#/dersler/fizik/14a">Physics 14a</a>. Even the low resistance created by the one-way valves, hoses and CO2 absorber of the circle system substantially increases the work of breathing in a sick neonate breathing spontaneously; therefore, in patients below <code>10 kg</code> some clinicians choose a light, low-resistance <strong>Mapleson D or Bain circuit</strong> [[K7 s. 1700]]. However, since positive-pressure controlled ventilation easily overcomes circuit resistance, the circle system can be used safely at any age during controlled ventilation; monitoring airway pressure detects tube kinking or endobronchial migration early [[K7 s. 1700]].</p>

  <p>Old adult ventilators cannot safely deliver the very small tidal volumes and high frequencies that neonates and infants require and therefore carry a risk of barotrauma; so in neonates, infants and young children, <strong>pressure-controlled ventilation (PCV)</strong> on current ventilators should be chosen [[K7 s. 1700–1701]]. In children weighing less than <code>10 kg</code>, adequate tidal volume is usually achieved with <strong><code>15–18 cm H2O</code> peak inspiratory pressure</strong>; in older children, with a tidal volume of <code>6–8 mL/kg</code>, <strong>volume-controlled ventilation (VCV)</strong> can be used; many spirometers are less accurate at low tidal volumes, and for manual ventilation to feel small volumes a <code>3 L</code> bag is replaced by a <strong><code>1 L</code> bag</strong> [[K7 s. 1701]]. Because in long, compliant adult circuits the compliance-related gas loss becomes very large compared with the child’s small tidal volume, paediatric circuits are made shorter, lighter and stiffer (low compliance); however, it must be remembered that changing to a paediatric circuit <strong>does not reduce dead space</strong>, because the additional mechanical dead space consists only of the distal limb of the Y-connector and the proximal part of the ETT outside the airway [[K7 s. 1701]]. Condensing humidifiers and heat–moisture exchangers (HME) create significant additional dead space and so should either not be used at all or a paediatric HME of suitable size should be chosen [[K7 s. 1701]].</p>

  <p><strong>Maintenance of anaesthesia and emergence management:</strong> Adult agents can be used for maintenance; after sevoflurane induction, some clinicians switch to isoflurane for maintenance to reduce emergence agitation and delirium [[K7 s. 1701]]. If the surgery is expected to cause postoperative pain, giving <strong>fentanyl (<code>1–1.5 mcg/kg</code>) or slow IV dexmedetomidine (<code>0.5 mcg/kg</code>, monitoring heart rate) <code>15–20 min</code> before the end of the procedure</strong> reduces the frequency of emergence delirium and agitation [[K7 s. 1701]]. Although MAC is higher in children than in adults, neonates are particularly sensitive to the myocardial depressant effects of general anaesthetics and so may not tolerate the concentrations needed to maintain surgical conditions with a volatile agent alone [[K7 s. 1701]].</p>

  ${sekil('kl19b_ett_lma', 'Live paediatric ETT size/depth, leak test, LMA and ventilation calculator', [
    'Uncuffed internal diameter ≈ 4 + Age/4 mm (premature 2.5–3; term 3–3.5 mm), lip depth ≈ 12 + Age/2 cm; at ≥4.0 mm a downsized cuffed tube is often used, with a 15–25 cm H2O leak test.',
    'In infants the tube should pass 1–2 cm beyond the glottis; in children <5 years forcing through the cricoid narrowing causes postoperative oedema, stridor and croup; a straight blade and a towel under the shoulders/doughnut pillow improve the laryngoscopic view.',
    'In patients <10 kg, pressure-controlled ventilation (PIP 15–18 cm H2O), a 1 L bag and a paediatric short/rigid circuit are chosen; the paediatric circuit reduces gas volume lost to circuit compliance but does not change dead space (beware HME).'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19b-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">3 five-item T/F questions on the POCA registry data in K7 Chapter 42, preoperative URTI/murmur/fasting decisions, monitoring rules and the principles of paediatric airway–ventilation.</p>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19b-1"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19b-2"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl19b-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <p><strong>Scenario.</strong> A 4-year-old boy weighing 16 kg presents for elective inguinal hernia repair. His mother says the child had a mild runny nose and cough without fever 10 days ago. On physical examination a soft, short systolic murmur without radiation is heard at the lower left sternal border, and the child has no IV access.</p>
    <p><strong>Question.</strong> Explain, with your reasoning, your preoperative decision regarding the URTI and heart murmur, your fasting–premedication plan, and your approach to induction and airway/ventilation in this child.</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Assessment of URTI and heart murmur:</strong> A viral URTI within the last 2–4 weeks increases the risk of perioperative wheeze 10-fold and the risk of laryngospasm 5-fold; if there is no severe cough, high fever or reactive airway history, the decision to proceed or postpone is made according to surgical urgency and symptom severity; if proceeding, consider an anticholinergic/salbutamol, consider using an LMA to avoid intubation, humidify the gases and prolong PACU observation [[K7 s. 1691–1692]]. A soft, short, non-radiating systolic murmur at the lower left sternal border in an asymptomatic child is consistent with an innocent Still’s vibratory murmur; if there are no symptoms or pathological features, cardiology/echo is not required, and if it is newly detected, the paediatrician evaluates it [[K7 s. 1692]].</li>
    <li><strong>Fasting and premedication:</strong> In the healthy child the ASA fasting rules apply: clear fluids can be given until 2 hours before, a light meal/milk/formula until 6 hours (breast milk 4 hours in infants) [[K7 s. 1693]]. In a 4-year-old with separation anxiety and fear of IV access, oral midazolam (0.3–0.5 mg/kg, 20–45 min before), the least traumatic option, or intranasal dexmedetomidine (1–2 mcg/kg) can be given as premedication [[K7 s. 1693]].</li>
    <li><strong>Induction and airway/circuit plan:</strong> As there is no IV line, after oral midazolam an unnoticed sevoflurane inhalational induction is carried out (in 70% N2O/30% O2 in 0.5% increments or a single breath of 7–8%); if laryngospasm develops before IV access is obtained, continuous 10 cm H2O PEEP is applied and IM suxamethonium (4 mg/kg, max 150 mg) + IM atropine (0.02 mg/kg, max 0.4 mg) are kept ready [[K7 s. 1696–1698]]. To avoid intubation, a #2.5 LMA (Table 42–6) can be placed in a 16 kg, 4-year-old child; if intubation is needed, a 4 + 4/4 = 5.0 mm uncuffed or a smaller cuffed ETT, a depth of 12 + 4/2 = 14 cm at the lips and a leak test of 15–25 cm H2O are targeted [[K7 s. 1697, 1699–1700]].</li>
    <li><strong>Monitoring and prevention of emergence agitation:</strong> A precordial stethoscope, age-appropriate alarm limits, temperature monitoring (room ≥26°C) and sidestream capnography with a short line sampling near the distal end are used; attention is paid to HME dead space and 6–8 mL/kg VCV or PCV is chosen [[K7 s. 1694, 1700–1701]]. To reduce emergence delirium at the end of painful surgery, fentanyl (1–1.5 mcg/kg) or slow IV dexmedetomidine (0.5 mcg/kg) can be given 15–20 min before the end [[K7 s. 1701]].</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> In the oral exam, state clearly the headings "Still’s vibratory murmur vs pathological murmur findings", "10-fold wheeze / 5-fold laryngospasm in URTI" and "15–25 cm H2O leak test".</div>
  <div class="note plain"><b>Follow-up questions.</b> The examiner may ask how you would correct the baseline/peak CO2 error on sidestream capnography in an 8 kg infant (near the distal end + short line + 100–150 mL/min flow) or what the alternative is if IV access cannot be obtained in an emergency (18G intraosseous route into the tibial medulla).</div>
</section>

<section class="wrap blk ders-sec" id="kl19b-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>According to POCA data, the risk of paediatric anaesthesia-related arrest is <code>~1.4/10,000</code>, the infant share is <code>55%</code> (<code>&lt;1 month</code> highest risk) and mortality is <code>26%</code>; the most common cause is drugs (<code>37%</code>; halothane CV depression, IV LA in caudal block after negative aspiration), and induction laryngospasm heads the respiratory causes [[K7 s. 1689–1690]].</li>
    <li>A URTI in the last <code>2–4 weeks</code> increases the risk of wheeze <code>10-fold</code> and the risk of laryngospasm <code>5-fold</code>; innocent murmurs are heard in <code>&gt;30%</code> of children; ASA fasting is <strong><code>2 h</code> clear fluids, <code>4 h</code> breast milk, <code>6 h</code> formula/light meal</strong> [[K7 s. 1691–1693]].</li>
    <li>In neonates, the SpO2 probe (right hand or ear) and arterial line (right radial artery) are placed <strong>preductally</strong>; in <code>&lt;10 kg</code> the capnography error is corrected with a short line + distal sampling + <code>100–150 mL/min</code>; hypoglycaemia thresholds are <code>&lt;30</code> in the neonate, <code>&lt;40</code> in the infant and <code>&lt;60 mg/dL</code> in the child [[K7 s. 1694–1695]].</li>
    <li>If there is no IV access, sevoflurane (<em>steal induction</em>) is chosen; in laryngospasm, <code>10 cm H2O</code> PEEP is used, IM suxamethonium + atropine are kept ready before deep sevo, and in an emergency the <code>18G</code> tibial <strong>intraosseous route</strong> is used (air bubbles are cleared because of PFO) [[K7 s. 1696–1698]].</li>
    <li>Uncuffed ETT <code>4 + Age/4</code> mm, depth <code>12 + Age/2</code> cm, leak test <code>15–25 cm H2O</code>, and <code>1–2 cm</code> beyond the glottis in infants; in <code>&lt;10 kg</code> use <code>15–18 cm H2O</code> PCV, a <code>1 L</code> bag and a rigid paediatric circuit (does not change dead space; HME increases it) [[K7 s. 1699–1701]].</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="19b"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/19a">← Previous: Paediatric anatomical–physiological development and pharmacological differences</a>
    <a href="#/dersler/klinik/19c">Next: Paediatric fluid therapy, regional anaesthesia, emergence and laryngospasm →</a>
  </nav>
</section>
`,
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl19b-1'] = soru(
    1,
    'Which of the following statements about Pediatric Perioperative Cardiac Arrest (POCA) Registry data and the principles of preoperative assessment are true?',
    'K7 Chapter 42 · Paediatric anaesthesia',
    [
      {
        t: 'In the POCA registry, 55% of anaesthesia-related cardiac arrests occurred in infants, and the highest risk is in neonates under 1 month.',
        d: true,
        n: 'True. In POCA, infants account for 55% of anaesthesia-related arrests and the <1 month group has the highest risk [[K7 s. 1689]].'
      },
      {
        t: 'A viral upper respiratory tract infection within 2–4 weeks before general anaesthesia increases the risk of perioperative laryngospasm about 5-fold and wheeze 10-fold.',
        d: true,
        n: 'True. A viral URTI within 2–4 weeks increases the risk of wheeze 10-fold and the risk of laryngospasm 5-fold. It also increases the risk of hypoxaemia and atelectasis [[K7 s. 1691]].'
      },
      {
        t: 'In healthy children, prolonging preoperative fasting as much as possible significantly reduces the risk of aspiration by raising gastric pH.',
        d: false,
        n: 'False. There is no evidence that prolonged fasting reduces aspiration risk; on the contrary, children given clear fluids a few hours before induction have been shown to have a lower residual volume and higher gastric pH [[K7 s. 1692]].'
      },
      {
        t: 'A soft, short systolic ejection murmur best heard at the lower left sternal border, without radiation, is usually an innocent Still’s vibratory murmur.',
        d: true,
        n: 'True. Soft, short, non-radiating systolic murmurs heard at the lower left sternal border are typically Still’s vibratory murmur due to flow from the left ventricle into the aorta [[K7 s. 1692]].'
      },
      {
        t: 'Obtaining negative aspiration during a caudal block guarantees that arrest due to intravascular injection of local anaesthetic will not occur.',
        d: false,
        n: 'False. In the POCA data, 9% of drug-related arrests were due to intravascular injection of local anaesthetic, and most developed despite negative aspiration before the caudal block [[K7 s. 1689]].'
      }
    ]
  );

  VERI.sorular['kl19b-2'] = soru(
    2,
    'Which of the following statements about paediatric monitoring, hypoglycaemia thresholds and induction techniques are true?',
    'K7 Chapter 42 · Paediatric anaesthesia',
    [
      {
        t: 'In neonates, the pulse oximeter probe should preferably be placed on the right hand or earlobe for preductal oxygen saturation.',
        d: true,
        n: 'True. The right hand/earlobe (and the right radial artery for an arterial catheter) reflect carotid and retinal O2 content because of their preductal position [[K7 s. 1694–1695]].'
      },
      {
        t: 'In children weighing less than 10 kg, the sampling flow rate should be increased above 300 mL/min to reduce measurement error in sidestream capnography.',
        d: false,
        n: 'False. To reduce the falsely high baseline / falsely low peak CO2 error in sidestream capnography, sampling should be moved closer to the distal tip of the ETT, the line shortened and the flow rate reduced to 100–150 mL/min [[K7 s. 1694]].'
      },
      {
        t: 'The hypoglycaemia threshold requiring urgent treatment is below 30 mg/dL in neonates, below 40 mg/dL in infants and below 60 mg/dL in older children.',
        d: true,
        n: 'True. According to K7, the hypoglycaemia thresholds requiring treatment are <30 in the neonate, <40 in the infant, <60 in the child and <80 mg/dL in the adult [[K7 s. 1695]].'
      },
      {
        t: 'Because of its low blood/gas partition coefficient, desflurane causes less cough and laryngospasm than sevoflurane during inhalational induction in children.',
        d: false,
        n: 'False. Desflurane and isoflurane are pungent and cause more cough, breath-holding and laryngospasm, so they are avoided in paediatric inhalational induction; sevoflurane is preferred [[K7 s. 1697]].'
      },
      {
        t: 'In an emergency paediatric patient in whom intravenous access cannot be obtained, an intraosseous infusion route can be established with an 18 gauge needle into the tibial medullary sinusoids.',
        d: true,
        n: 'True. If IV access is impossible, an 18G IO needle into the tibia is the standard PALS/ACLS/trauma approach and allows all IV drugs to be administered almost as rapidly as by the IV route [[K7 s. 1698]].'
      }
    ]
  );

  VERI.sorular['kl19b-3'] = soru(
    3,
    'Which of the following statements about paediatric tracheal intubation, breathing circuits and ventilation management are true?',
    'K7 Chapter 42 · Paediatric anaesthesia',
    [
      {
        t: 'Because the infant’s prominent occiput forces the head into extension, the head should be laid completely flat without a pillow under the shoulders before intubation.',
        d: false,
        n: 'False. The infant’s prominent occiput forces the head into flexion; this tendency is corrected by slightly elevating the shoulders with a towel and placing the head on a doughnut pillow [[K7 s. 1699]].'
      },
      {
        t: 'By the age-based formula, the estimated uncuffed ETT internal diameter in a 4-year-old child is 5.0 mm and the tube depth at the lips is 14 cm.',
        d: true,
        n: 'True. 4 + 4/4 = 5 mm and 12 + 4/2 = 14 cm; moreover, many anaesthetists no longer use uncuffed tubes of ≥4.0 mm [[K7 s. 1699–1700]].'
      },
      {
        t: 'The correct size of the endotracheal tube is confirmed by the tube passing easily through the larynx and a gas leak developing at a pressure of 15–25 cm H2O.',
        d: true,
        n: 'True. Absence of a leak at 15–25 cm H2O indicates an oversized tube or an over-inflated cuff and should be corrected to prevent postoperative oedema [[K7 s. 1699–1700]].'
      },
      {
        t: 'Switching from an adult breathing circuit to a shorter, more rigid paediatric circuit markedly reduces the additional mechanical dead space of the respiratory system.',
        d: false,
        n: 'False. Paediatric circuits reduce gas volume lost to circuit compliance; however, since additional mechanical dead space consists only of the distal limb of the Y-connector and the external part of the ETT, changing the circuit does not change dead space (an HME increases dead space) [[K7 s. 1701]].'
      },
      {
        t: 'In children weighing less than 10 kg, adequate tidal volumes are usually obtained with pressure-controlled ventilation at a peak inspiratory pressure of 15–18 cm H2O.',
        d: true,
        n: 'True. To avoid barotrauma in neonates, infants and small children, PCV (15–18 cm H2O PIP in <10 kg) and a 1 L bag for manual ventilation are preferred [[K7 s. 1700–1701]].'
      }
    ]
  );
})();
