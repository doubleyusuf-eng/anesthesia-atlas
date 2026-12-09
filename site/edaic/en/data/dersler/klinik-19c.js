(function () {
  'use strict';

  VERI.sorular = VERI.sorular || {};

  function sekil(id, baslik, ekstra) {
    const ic = Array.isArray(ekstra)
      ? `<p class="viz-alt-metin">${baslik}:</p><ul>${ekstra.map((m) => `<li>${m}</li>`).join('')}</ul>`
      : `<p class="viz-alt-metin">${ekstra || baslik}</p>`;
    return `<div class="viz"><div class="viz-baslik">${baslik}</div><div data-viz="${id}">${ic}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  }

  SAYFALAR['dersler/klinik/19c'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 19 · Lesson 19c',
    baslik: 'Paediatric fluid therapy, regional anaesthesia, recovery and laryngospasm',
    lede: '4-2-1 maintenance and preoperative deficit calculation, blood/third-space replacement with HbF→HbA physiology, caudal and peripheral blocks, sedation outside the operating theatre, the laryngospasm algorithm, post-intubation croup and paediatric analgesia.',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">
  <a href="#/dersler/klinik/19c" data-scroll="kl19c-sivi">Fluid and blood replacement</a>
  <a href="#/dersler/klinik/19c" data-scroll="kl19c-kaudal">Regional anaesthesia and caudal block</a>
  <a href="#/dersler/klinik/19c" data-scroll="kl19c-sedasyon">Sedation techniques</a>
  <a href="#/dersler/klinik/19c" data-scroll="kl19c-laringospazm">Recovery and laryngospasm</a>
  <a href="#/dersler/klinik/19c" data-scroll="kl19c-krup-agri">Croup and postoperative pain</a>
  <a href="#/dersler/klinik/19c" data-scroll="kl19c-p1">Part I</a>
  <a href="#/dersler/klinik/19c" data-scroll="kl19c-p2">Part II</a>
  <a href="#/dersler/klinik/19c" data-scroll="kl19c-ozet">Summary</a>
</nav>

<section class="wrap blk ders-sec" id="kl19c-sivi">
  <h2>Perioperative fluid requirements, fasting deficit and transfusion</h2>
  <p class="intro">The margin for error in fluid intake and loss is extremely narrow in small children; to avoid unnecessary fluid loading, a programmable infusion pump, a microdrip burette and drug flush lines with low dead space are used [[K7 s. 1701–1702]].</p>

  <p>In neonates and infants in whom intravenous fluid administration is not meticulously managed, <strong>fluid overload</strong> can develop rapidly; prominent veins, flushing of the skin, a rise in blood pressure, a fall in serum sodium and <strong>loss of the skin folds of the upper eyelids</strong> are the characteristic signs of excess fluid load [[K7 s. 1702]]. Perioperative fluid therapy is planned in three components: <strong>maintenance</strong>, <strong>preoperative deficits</strong> and <strong>replacement (blood loss and third space)</strong> [[K7 s. 1702]].</p>

  <p><strong>Maintenance fluid requirements (the 4:2:1 rule):</strong> The hourly maintenance rate is calculated as <code>4 mL/kg/h</code> for the first <code>10 kg</code> of body weight, <code>2 mL/kg/h</code> for the second <code>10 kg</code> and <code>1 mL/kg/h</code> for every kilogram above <code>20 kg</code> [[K7 s. 1702]]. Although the choice of maintenance fluid is still debated, adding <code>20 mEq/L KCl</code> to <strong><code>D5 1/2 NS</code></strong> provides adequate dextrose and electrolytes at these rates; however, because neonates have a limited capacity to excrete a sodium load, <strong><code>D5 1/4 NS</code></strong> may be more appropriate [[K7 s. 1702]]. To maintain euglycaemia (<code>40–125 mg/dL</code>), children up to <code>8 years of age</code> need glucose at <code>6 mg/kg/min</code> and premature neonates need <code>6–8 mg/kg/min</code>; in older children and adults, by contrast, hepatic glycogenolysis and gluconeogenesis maintain normoglycaemia even with glucose-free fluids [[K7 s. 1702]]. Because hepatic glucose production is highly variable in major surgery and critical illness, the glucose infusion rate should be titrated to frequent blood glucose measurements, particularly during long operations in neonates and infants, to avoid both hypoglycaemia and hyperglycaemia [[K7 s. 1702]].</p>

  <div class="note plain"><b>Atlas note · Current guidance.</b> The book recommends hypotonic D5 1/2 NS for maintenance. Because of the risk of hyponatraemia, current paediatric guidelines recommend a glucose-containing isotonic (balanced) electrolyte solution for perioperative maintenance.</div>

  <p><strong>Preoperative fluid deficit:</strong> In addition to the maintenance infusion, the fluid deficit that accumulates during preoperative fasting must also be replaced; for example, a <code>5 kg</code> infant who has had no fluids for <code>4 hours</code> has a deficit of <code>5 kg × 4 mL/kg/h × 4 h = 80 mL</code> [[K7 s. 1702]]. Unlike adults, infants respond to dehydration with <strong>a fall in blood pressure without an increase in heart rate</strong> [[K7 s. 1702]]. The preoperative deficit is often added to the hourly maintenance and given in portions of <strong><code>50%</code> in the 1st hour and <code>25%</code> each in the 2nd and 3rd hours</strong> (in the <code>5 kg</code> example, <code>80/2 + 20 = 60 mL</code> in the first hour and <code>80/4 + 20 = 40 mL</code> in the second and third hours) [[K7 s. 1702]]. To avoid provoking hyperglycaemia, dextrose-containing solutions should not be given as a bolus; the deficit is usually replaced with balanced/hypotonic salt solutions such as <strong>lactated Ringer's</strong> or <code>1/2 NS</code>, because normal saline has the disadvantage of causing hyperchloraemic acidosis [[K7 s. 1702–1703]].</p>

  <p><strong>Blood loss, HbF→HbA transition and transfusion:</strong> The blood volume per kilogram of children is proportionally larger than that of adults (<code>65–75 mL/kg</code>): <code>100 mL/kg</code> in the premature neonate, <code>85–90 mL/kg</code> in the term neonate and <code>80 mL/kg</code> in infants [[K7 s. 1703]]. The initial haematocrit of <code>55%</code> in the healthy term neonate physiologically falls to <code>30% at 3 months</code> and rises again to <code>35% at 6 months</code>; over the same period, the <code>75%</code> fetal haemoglobin fraction at birth (<strong>HbF</strong> — high O2 affinity, low PaO2 and poor oxygen release to the tissues) gives way by <code>6 months</code> to almost <code>100%</code> adult haemoglobin (<strong>HbA</strong> — low O2 affinity, good oxygen release to the tissues) [[K7 s. 1703]]. Traditionally, each <code>1 mL</code> of blood loss, down to a predetermined lower haematocrit limit, was replaced with <code>3 mL</code> of glucose-free lactated Ringer's or <code>1 mL of 5% albumin</code>; today, to avoid excessive fluid loading, blood loss is mostly replaced with colloid (albumin) or directly with packed red cells [[K7 s. 1703]].</p>

  <p>The target haematocrit for transfusion may be kept at a high threshold such as <code>40%</code> in premature and sick neonates, whereas a haematocrit of <code>20–26%</code> is generally well tolerated in healthy older children [[K7 s. 1703]]. Because the intravascular volume of neonates and infants is small, rapid blood transfusions increase the risk of electrolyte disturbances such as hyperglycaemia, hyperkalaemia and hypocalcaemia [[K7 s. 1703]]. When blood loss exceeds <code>1–2</code> blood volumes, <code>10–15 mL/kg</code> of fresh frozen plasma (FFP) and platelets should be given; particularly in trauma haemorrhage, the current approach favours giving plasma and platelets earlier within a massive transfusion protocol [[K7 s. 1703]]. For every <code>10 kg</code>, <code>1 unit</code> of platelets raises the platelet count by about <code>50,000/µL</code>, and the paediatric cryoprecipitate dose is also <code>1 unit / 10 kg</code> [[K7 s. 1703]]. <strong>Third-space loss</strong> cannot be measured and is estimated according to the surgical trauma (its existence, and whether it results from excess fluid, is debated today): lactated Ringer's at <code>0–2 mL/kg/h</code> is recommended for an atraumatic procedure (for example squint surgery) and at <code>6–10 mL/kg/h</code> for traumatic procedures (for example an abdominal abscess) [[K7 s. 1704]].</p>

  <table class="tablo kl19c-tablo">
    <thead>
      <tr>
        <th>Parameter</th>
        <th>Paediatric value or formula</th>
        <th>Clinical management emphasis</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Maintenance &amp; glucose</td>
        <td><code>4:2:1</code> rule · <code>≤8 years</code>: <code>6 mg/kg/min</code>, preterm neonates: <code>6–8 mg/kg/min</code> [[K7 s. 1702]]</td>
        <td><code>D5 1/4 NS</code> is preferred in neonates because the sodium load is restricted; no dextrose bolus is given [[K7 s. 1702]]</td>
      </tr>
      <tr>
        <td>Estimated blood volume (EBV)</td>
        <td>Preterm neonate <code>100</code>, term neonate <code>85–90</code>, infant <code>80</code>, adult <code>65–75 mL/kg</code> [[K7 s. 1703]]</td>
        <td>Target Hct: up to <code>40%</code> in sick/premature infants vs <code>20–26%</code> in healthy children [[K7 s. 1703]]</td>
      </tr>
      <tr>
        <td>Products in massive loss</td>
        <td>FFP / Platelets: <code>10–15 mL/kg</code> · Platelets / Cryoprecipitate: <code>1 U / 10 kg</code> [[K7 s. 1703]]</td>
        <td>Hyperkalaemia, hypocalcaemia and hyperglycaemia must be monitored closely during rapid transfusion [[K7 s. 1703]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19c_sivi_hesap', 'Live paediatric 4-2-1 maintenance, fasting deficit and EBV/transfusion calculator', [
    'Hourly maintenance by the 4-2-1 rule (4/2/1 mL/kg/h) and the 50%-25%-25% hourly replacement rate of the fasting deficit are calculated dynamically.',
    'Fluid overload is recognised by prominent veins, flushing, hypertension, hyponatraemia and loss of the upper eyelid folds; dextrose boluses are avoided.',
    'Estimated blood volume is 100 in preterm neonates, 85–90 in term neonates and 80 mL/kg in infants. If blood loss exceeds 1–2 blood volumes, give 10–15 mL/kg of FFP/platelets and 1 U/10 kg of cryoprecipitate.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19c-kaudal">
  <h2>Paediatric regional anaesthesia, caudal block and peripheral techniques</h2>
  <p class="intro">In children, regional blocks are usually added to general anaesthesia, reducing the general anaesthetic requirement and providing better postoperative analgesia; most peripheral blocks are performed safely under ultrasound guidance in anaesthetised children [[K7 s. 1704, 1706]].</p>

  <p><strong>Caudal epidural block</strong> is a common and effective method for circumcision, inguinal hernia repair, hypospadias repair, anal surgery, talipes equinovarus (<em>clubfoot</em>) and other infraumbilical procedures [[K7 s. 1704]]. Infection around the sacral hiatus, coagulopathy or an anatomical anomaly is a contraindication; the patient is usually placed in the lateral position under light anaesthesia or sedation [[K7 s. 1704]]. Technically, a short-bevel <code>22 gauge</code> needle is used; if loss of resistance is to be used, the glass syringe should be filled not with air but with <strong>saline</strong> because of the risk of <strong>air embolism</strong> [[K7 s. 1704]]. After the characteristic <em>pop</em> felt as the sacrococcygeal membrane is penetrated, the angle of entry of the needle is lowered and the needle is advanced only a few millimetres to avoid entering the <strong>dural sac</strong> or the anterior body of the sacrum [[K7 s. 1704]].</p>

  <p>After advancing the needle, aspirate to check for blood or CSF and inject the local anaesthetic slowly; the absence of tachycardia after a <code>2 mL</code> test dose containing <code>1:200,000</code> adrenaline (epinephrine) helps exclude intravascular placement [[K7 s. 1704–1705]]. The most commonly used agents are <strong><code>0.125–0.25%</code> bupivacaine</strong> or <strong><code>0.2%</code> ropivacaine</strong>, which has lower cardiac toxicity on a milligram basis; adding adrenaline to the solution increases the degree of motor block, and clonidine is also frequently used alone or in combination [[K7 s. 1705]]. <strong>Morphine (<code>25 mcg/kg</code>)</strong> or <strong>hydromorphone (<code>6 mcg/kg</code>)</strong> added to prolong analgesia in inpatients increases the risk of <strong>delayed postoperative respiratory depression</strong> [[K7 s. 1705]]. The volume of local anaesthetic varies with the target dermatomal level: <strong><code>0.5 mL/kg</code> for a sacral block</strong> and <strong><code>1.25 mL/kg</code> for a mid-thoracic block</strong> are required; a single injection usually lasts <code>4–12 hours</code>, and urinary retention is not a problem after a single-shot caudal [[K7 s. 1705]]. For a prolonged block, continuous <code>0.125%</code> bupivacaine or <code>0.1%</code> ropivacaine (<code>0.2–0.4 mg/kg/h</code>) or fentanyl (<code>2 mcg/mL</code> at <code>0.6 mcg/kg/h</code>) can be infused through a <code>20G</code> caudal catheter; rare complications are local anaesthetic systemic toxicity (seizures, hypotension, arrhythmia), spinal block and respiratory depression [[K7 s. 1705]].</p>

  <p><strong>Other central and peripheral blocks:</strong> In anaesthetised children, midline or paramedian lumbar and thoracic epidural catheters can be placed with standard loss of resistance; in small children, catheters introduced caudally have been advanced to the thoracic level with radiographic confirmation [[K7 s. 1705]]. For abdominal wall analgesia, a <strong>unilateral TAP block</strong> after inguinal hernia repair, a <strong>bilateral TAP block</strong> for a lower midline incision and <strong>rectus sheath blocks</strong> for upper abdominal midline incisions are effective [[K7 s. 1705]]. In some centres <strong>spinal anaesthesia</strong> is used for infraumbilical surgery in neonates and infants: hypotension due to sympathectomy is minimal in children, an IV line can easily be placed in the foot after spinal anaesthesia, and its use is becoming more widespread as concern about general anaesthetic neurotoxicity grows [[K7 s. 1705–1706]].</p>

  <p>Because most children cannot tolerate awake blocks, peripheral nerve blocks and catheters are mostly performed under anaesthesia and with ultrasound guidance [[K7 s. 1704, 1706]]. For upper limb surgery the axillary, supraclavicular and infraclavicular brachial plexus blocks stand out; by contrast, because rare <strong>accidental intramedullary injection</strong> has been reported in anaesthetised adults, the <strong>interscalene block</strong> should be performed in anaesthetised children only in hands experienced in ultrasound and for upper shoulder surgery where another block would be inadequate [[K7 s. 1706]]. Lower limb blocks include single-shot or continuous femoral, adductor canal and sciatic blocks, with a gluteal or popliteal approach for the sciatic block. These and terminal nerve blocks such as penile, ilioinguinal, digital, median and occipital blocks are readily performed [[K7 s. 1704, 1706]]. Ultrasound guidance is used more often than nerve stimulation for blocks [[K7 s. 1704]].</p>

  ${sekil('kl19c_kaudal', 'Paediatric caudal anaesthesia anatomy and needle advancement technique', [
    'Use a short-bevel 22G needle and fill the loss-of-resistance syringe with saline to prevent air embolism. Lower the needle angle after feeling the "pop" as the needle passes through the sacrococcygeal membrane.',
    'After crossing the membrane, advance the needle only a few mm to avoid entering the dural sac or the anterior body of the sacrum. Tachycardia after a 2 mL test dose containing 1:200,000 adrenaline indicates intravascular placement.',
    'The volume is 0.5 mL/kg for a sacral block and 1.25 mL/kg for a mid-thoracic block (4–12 h duration); urinary retention is not a problem with a single-shot caudal.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19c-sedasyon">
  <h2>Paediatric sedation for procedures inside and outside the operating theatre</h2>
  <p class="intro">For non-surgical procedures such as imaging, bronchoscopy, endoscopy, cardiac catheterisation or casting, the same anaesthetic safety standards apply across the spectrum from minimal anxiolysis to deep sedation [[K7 s. 1706]].</p>

  <p>When sedating paediatric patients inside or outside the operating theatre, anaesthetists are bound, even for moderate and deep sedation, by <strong>exactly the same preoperative preparation (for example fasting rules), assessment, monitoring and postoperative care standards</strong> as for general anaesthesia [[K7 s. 1706]]. In procedures such as imaging studies, bronchoscopy, gastrointestinal endoscopy, cardiac catheterisation, dressing changes, casting and bone marrow aspiration, the requirement may vary, depending on the patient and the procedure, from minimal anxiolysis to moderate/conscious sedation and analgesia, deep sedation and full general anaesthesia [[K7 s. 1706]]. The most common complications during moderate or deep sedation are <strong>airway obstruction and hypoventilation</strong>; in deep sedation and general anaesthesia the risk of cardiovascular depression is added to these, and when more than one sedative is combined, doses should be reduced because of synergistic respiratory–circulatory depression [[K7 s. 1706–1707]]. With all agents, supplemental oxygen and close monitoring of the airway, ventilation and vital signs are mandatory [[K7 s. 1707]].</p>

  <table class="tablo kl19c-tablo">
    <thead>
      <tr>
        <th>Sedative agent</th>
        <th>Route and dose</th>
        <th>Efficacy and safety warning</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Chloral hydrate</td>
        <td>Oral or rectal <code>25–100 mg/kg</code> (historical agent) [[K7 s. 1707]]</td>
        <td>A poor choice because of its slow onset of up to <code>60 min</code>, prolonged somnolence with a half-life of <code>8–11 hours</code>, and a <strong>tendency to cardiac arrhythmia</strong> at moderate sedation doses [[K7 s. 1707]]</td>
      </tr>
      <tr>
        <td>Midazolam</td>
        <td>Oral <code>0.5 mg/kg</code> or IV <code>0.1–0.15 mg/kg</code> [[K7 s. 1707]]</td>
        <td>Its effect is rapidly reversed with <strong>flumazenil</strong>; doses should be reduced in multidrug combinations because of synergistic respiratory and CV depression [[K7 s. 1707]]</td>
      </tr>
      <tr>
        <td>Propofol</td>
        <td>IV titration or TCI (<em>Diprifusor</em>) infusion [[K7 s. 1707]]</td>
        <td>By far the most useful agent, but not approved for paediatric ICU sedation or for use by those not trained in general anaesthesia; the LMA is well tolerated at high doses, and O2 + close monitoring are essential [[K7 s. 1707]]</td>
      </tr>
      <tr>
        <td>Dexmedetomidine</td>
        <td>Intranasal administration (without the need for an IV line) [[K7 s. 1707]]</td>
        <td>Useful especially for imaging studies in infants who have no IV access or do not need it [[K7 s. 1707]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19c_sedasyon', 'Paediatric sedation management for procedures inside and outside the operating theatre', [
    'In moderate/deep sedation the standards for fasting, assessment, monitoring and postoperative care are the same as for general anaesthesia; the most common problems are airway obstruction and hypoventilation.',
    'Chloral hydrate (8–11 h half-life, arrhythmia) is a poor choice; midazolam is reversed with flumazenil; propofol TCI (Diprifusor) is given only by a trained team with O2 and respiratory monitoring.',
    'Intranasal dexmedetomidine is effective for imaging sedation in infants without IV access.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19c-laringospazm">
  <h2>Emergence, timing of extubation and the laryngospasm algorithm</h2>
  <p class="intro">Children are particularly prone to two common complications after anaesthesia, laryngospasm and post-intubation croup; postoperative pain, as in adults, also requires close monitoring [[K7 s. 1707]].</p>

  <p>Where children are extubated after general anaesthesia varies by centre: in some paediatric hospitals all children are taken to the recovery unit (PACU) with the ETT or LMA in place and are extubated by the PACU nurse once they meet set criteria, whereas in other centres almost all children are extubated in the operating theatre, and a high level of safety is reported with both protocols [[K7 s. 1707]].</p>

  <p><strong>Laryngospasm</strong> is a forceful, involuntary spasm of the laryngeal muscles caused by stimulation of the <strong>superior laryngeal nerve</strong>; it can occur at induction without an endotracheal tube, on emergence or at any stage in between (even if it occurs with the tube in place, it goes unnoticed) [[K7 s. 1708]]. It is markedly more common in young children than in adults (<strong>about <code>1:50</code> anaesthetics</strong>) and is seen most often in <strong>infants aged <code>1–3 months</code></strong>; a recent URTI or <strong>exposure to passive tobacco smoke</strong> markedly increases the risk [[K7 s. 1708]].</p>

  <p>To prevent laryngospasm, the patient should be extubated either <strong>fully awake</strong> (when the eyes are open) or <strong>under deep anaesthesia</strong> (breathing spontaneously but neither swallowing nor coughing); although there is no firm evidence that one of these two extremes is superior to the other, it is generally accepted that <strong>extubation in the light plane between the two is more dangerous</strong> [[K7 s. 1708]]. Although laryngospasm usually develops immediately after extubation, it can also develop in the recovery room when an awakening child chokes on pharyngeal secretions; for this reason all somnolent paediatric patients should be observed in the <strong>lateral position</strong> so that oral secretions run away from the vocal cords, and having the parents at the bedside as the child wakes may reduce anxiety [[K7 s. 1708]].</p>

  <div class="card">
    <p><strong>Stepwise emergency treatment protocol for laryngospasm:</strong></p>
    <ul>
      <li><strong>Step 1 (Mechanical opening):</strong> Gentle positive-pressure ventilation and a <em>jaw thrust</em> are applied [[K7 s. 1708]].</li>
      <li><strong>Step 2 (Pharmacological deepening):</strong> Deepening anaesthesia with IV propofol or giving IV lidocaine (<code>1–1.5 mg/kg</code>) [[K7 s. 1708]].</li>
      <li><strong>Step 3 (Breaking it with a muscle relaxant):</strong> Paralysis and controlled ventilation with IV suxamethonium (<code>0.5–1 mg/kg</code>) or IV rocuronium (<code>0.4 mg/kg</code>); if there is no IV access and conservative measures have failed, IM suxamethonium (<code>4–6 mg/kg</code>) is given together with atropine [[K7 s. 1708]].</li>
    </ul>
  </div>

  ${sekil('kl19c_laringospazm', 'Laryngospasm prevention and stepwise emergency treatment algorithm', [
    'Caused by superior laryngeal nerve stimulation, it occurs in ~1:50 anaesthetics (most often at 1–3 months; URTI and passive smoke exposure↑); extubation should be done either fully awake or in a deep plane.',
    'Treatment: Gentle PPV + jaw thrust → IV propofol / IV lidocaine (1–1.5 mg/kg) → IV suxamethonium (0.5–1 mg/kg) or rocuronium (0.4 mg/kg).',
    'If there is no IV access, IM suxamethonium (4–6 mg/kg) with atropine is chosen; in the PACU a somnolent child is placed in the lateral position for secretion drainage.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19c-krup-agri">
  <h2>Post-intubation croup and postoperative pain management</h2>
  <p class="intro">Mucosal oedema at the level of the cricoid cartilage can produce croup in the first 3 hours after extubation; for postoperative analgesia, multimodal regional–non-opioid approaches and age-appropriate PCA protocols reduce the opioid load [[K7 s. 1708–1709]].</p>

  <p><strong>Post-intubation croup</strong> arises from glottic or tracheal oedema and develops most often at the <strong>cricoid cartilage</strong>, because this is the narrowest point of the paediatric airway [[K7 s. 1708]]. The risk of croup is markedly lower when a correctly sized ETT that allows a slight air leak at <code>10–25 cm H2O</code> is used; by contrast, <strong>early childhood at <code>1–4 years</code></strong>, repeated intubation attempts, an excessively large ETT, prolonged surgery, head and neck procedures and excessive movement of the tube while in place (coughing or turning of the patient's head) increase the risk [[K7 s. 1708–1709]]. The picture of croup appears later than laryngospasm but almost always <strong>within <code>3 hours</code> after extubation</strong> [[K7 s. 1709]]. For prevention, <strong>IV dexamethasone (<code>0.25–0.5 mg/kg</code>)</strong> may reduce the development of oedema, whereas for treating established symptoms <strong>inhalation of nebulised racemic adrenaline</strong> (<code>0.25–0.5 mL</code> of a <code>2.25%</code> solution in <code>2.5 mL</code> of normal saline) is generally effective [[K7 s. 1709]].</p>

  <p><strong>Postoperative pain management:</strong> The use of regional block and catheter techniques for effective control of paediatric pain has increased rapidly [[K7 s. 1709]]. The commonly used parenteral opioids are <strong>fentanyl (<code>1–2 mcg/kg</code>)</strong>, <strong>morphine (<code>0.05–0.1 mg/kg</code>)</strong> and <strong>hydromorphone (<code>15 mcg/kg</code>)</strong>, and multimodal regimens containing <strong>ketorolac (<code>0.5–0.75 mg/kg</code>)</strong>, <strong>IV dexmedetomidine</strong> and oral, rectal or IV <strong>paracetamol</strong> markedly reduce the opioid requirement (paracetamol is a good alternative to ketorolac) [[K7 s. 1709]].</p>

  <p>Depending on the level of maturity and preoperative education, <strong>patient-controlled analgesia (PCA) can be used successfully even in children as young as <code>5 years</code></strong> [[K7 s. 1709]]. With a <code>10-minute</code> lockout interval, the recommended demand dose in PCA is <code>20 mcg/kg</code> for morphine and <code>5 mcg/kg</code> for hydromorphone; as in adults, adding a continuous basal infusion (morphine <code>0–12 mcg/kg/h</code>, hydromorphone <code>0–3 mcg/kg/h</code>) increases the risk of respiratory depression, and morphine can also be given by the subcutaneous route [[K7 s. 1709]]. Nurse-controlled and parent-controlled analgesia remain controversial but are widely used options in clinical practice [[K7 s. 1709]]. For continuous epidural analgesia, <code>2–2.5 mcg/mL</code> fentanyl (or equivalent morphine/hydromorphone) is usually added to solutions of <code>0.1–0.125%</code> bupivacaine or <code>0.1–0.2%</code> ropivacaine and infused at <code>0.1–0.4 mL/kg/h</code> according to the catheter site and the patient's weight; continuous peripheral nerve block infusions are used less often than in adults [[K7 s. 1709]].</p>

  <table class="tablo kl19c-tablo">
    <thead>
      <tr>
        <th>Recovery / Pain area</th>
        <th>Agent or protocol used</th>
        <th>Timing and critical safety note</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Post-intubation croup</td>
        <td>Prevention: IV dexamethasone <code>0.25–0.5 mg/kg</code> · Treatment: nebulised racemic adrenaline (<code>0.25–0.5 mL of 2.25%</code> in <code>2.5 mL</code> saline) [[K7 s. 1709]]</td>
        <td>Due to cricoid cartilage oedema; common at <code>1–4 years</code> and when there is no leak at <code>10–25 cm H2O</code>; almost always appears <code>≤3 hours</code> after extubation [[K7 s. 1708–1709]]</td>
      </tr>
      <tr>
        <td>Multimodal analgesia and PCA</td>
        <td>Fentanyl <code>1–2 mcg/kg</code>, morphine <code>0.05–0.1 mg/kg</code>, hydromorphone <code>15 mcg/kg</code> · Ketorolac <code>0.5–0.75 mg/kg</code> + dexmedetomidine + paracetamol [[K7 s. 1709]]</td>
        <td>PCA at <code>≥5 years</code> (10-min lockout: morphine <code>20 mcg/kg</code>, hydromorphone <code>5 mcg/kg</code>); a continuous infusion increases respiratory depression [[K7 s. 1709]]</td>
      </tr>
      <tr>
        <td>Continuous epidural infusion</td>
        <td><code>0.1–0.125%</code> bupivacaine or <code>0.1–0.2%</code> ropivacaine + <code>2–2.5 mcg/mL</code> fentanyl (<code>0.1–0.4 mL/kg/h</code>) [[K7 s. 1709]]</td>
        <td>Adjusted to the catheter level and the patient's size; continuous peripheral nerve block catheters are less common in children than in adults [[K7 s. 1709]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19c_krup_agri', 'Post-intubation croup treatment and paediatric multimodal pain protocols', [
    'Post-intubation croup (1–4 years, large ETT/repeated attempts/head movement) appears within 3 hours after extubation; IV dexamethasone 0.25–0.5 mg/kg is used for prevention and nebulised racemic adrenaline for treatment.',
    'Multimodal analgesia: ketorolac (0.5–0.75 mg/kg), paracetamol (PO/rectal/IV) and IV dexmedetomidine reduce the opioid requirement; PCA can be used from 5 years of age.',
    'PCA (10-min lockout): morphine 20 mcg/kg or hydromorphone 5 mcg/kg (a basal infusion increases respiratory depression); epidural infusion 0.1–0.125% bupivacaine/0.1–0.2% ropivacaine + fentanyl at 0.1–0.4 mL/kg/h.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19c-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">3 five-statement T/F questions on the paediatric fluid–transfusion, caudal/regional anaesthesia, sedation, laryngospasm and croup/pain protocols in K7 Chapter 42.</p>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19c-1"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19c-2"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19c-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl19c-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <p><strong>Scenario.</strong> A 3-month-old boy weighing 5 kg, fasted for 4 hours and scheduled for elective hypospadias repair, has an IV cannula placed after sevoflurane induction, and a caudal block is planned for postoperative analgesia. Immediately after extubation at the end of the operation, he develops inspiratory stridor, complete airway obstruction and oxygen desaturation.</p>
    <p><strong>Question.</strong> For this 5 kg infant, explain the perioperative fluid plan for the first 3 hours (maintenance + fasting deficit), the physiological haematocrit/Hb status at 3 months, the safe caudal block technique and the stepwise treatment of the laryngospasm that develops after extubation.</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>4-2-1 maintenance and fasting deficit calculation:</strong> In a 5 kg infant, hourly maintenance is 5 × 4 = 20 mL/h, and the 4-hour fasting deficit is 20 × 4 = 80 mL [[K7 s. 1702]]. The deficit is replaced by the 50%–25%–25% rule: 80/2 + 20 = 60 mL in the 1st hour and 80/4 + 20 = 40 mL in the 2nd and 3rd hours; to prevent hyperglycaemia no dextrose bolus is given, lactated Ringer's or 1/2 NS is chosen for the deficit, and D5 1/2 NS + 20 mEq/L KCl for maintenance (D5 1/4 NS in the neonate because of limited sodium tolerance) [[K7 s. 1702–1703]].</li>
    <li><strong>Haematocrit and blood volume physiology at 3 months:</strong> In an infant the EBV is 80 mL/kg (400 mL) [[K7 s. 1703]]. The haematocrit of 55% in the healthy term neonate physiologically falls to 30% by the 3rd month, and by the 6th month Hct rises to 35% as the haemoglobin profile shifts from 75% HbF at birth to ~100% HbA; infants respond to dehydration with hypotension without tachycardia [[K7 s. 1702–1703]].</li>
    <li><strong>Safe caudal block:</strong> With a short-bevel 22G needle and a saline-filled syringe to prevent air embolism, after the "pop" is felt through the sacrococcygeal membrane the angle is lowered and the needle is advanced only a few mm; after aspiration for blood/CSF, the absence of tachycardia with a 2 mL test dose containing 1:200,000 adrenaline helps exclude IV placement; 0.5 mL/kg (0.125–0.25% bupivacaine or 0.2% ropivacaine) is injected slowly for a sacral/subumbilical procedure (urinary retention is not a problem with a single dose) [[K7 s. 1704–1705]].</li>
    <li><strong>Treatment of laryngospasm after extubation:</strong> It is most common in infants aged 1–3 months; gentle PPV + jaw thrust is applied immediately, if there is no response anaesthesia is deepened with IV propofol or IV lidocaine (1–1.5 mg/kg), and if it does not resolve one moves to controlled ventilation with IV suxamethonium (0.5–1 mg/kg) or rocuronium (0.4 mg/kg) (IM suxamethonium 4–6 mg/kg with atropine if there is no IV access) [[K7 s. 1708]].</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> In the oral exam, state clearly how replacing the 80 mL deficit alongside maintenance gives hourly totals of 60–40–40 mL, why the needle angle is lowered after the sacrococcygeal membrane, and the 3-step treatment of laryngospasm.</div>
  <div class="note plain"><b>Follow-up questions.</b> If stridor develops 2 hours after extubation, the examiner may ask what the diagnosis would be (post-intubation croup, within ≤3 hours) and its treatment (IV dexamethasone 0.25–0.5 mg/kg + nebulised racemic adrenaline).</div>
</section>

<section class="wrap blk ders-sec" id="kl19c-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Paediatric maintenance is calculated with the <strong>4-2-1 rule</strong> (<code>≤8 years 6 mg/kg/min</code> glucose; <code>D5 1/4 NS</code> in the neonate); a 4-hour fasting deficit is distributed as <code>50%–25%–25%</code> and no dextrose bolus is given; fluid overload causes loss of the eyelid folds and hyponatraemia [[K7 s. 1702]].</li>
    <li>Blood volume is <code>100</code> in the preterm neonate, <code>85–90</code> in the term neonate and <code>80 mL/kg</code> in the infant; the physiological Hct falls to <code>30%</code> at 3 months; in massive loss <code>10–15 mL/kg</code> FFP/platelets and <code>1 U/10 kg</code> cryoprecipitate are given (hyperkalaemia/hypocalcaemia with rapid transfusion) [[K7 s. 1703]].</li>
    <li>For a caudal block, the angle is lowered after the "pop" with a <code>22G</code> short-bevel needle + a saline syringe (avoid the dural sac!); sacral <code>0.5 mL/kg</code> → mid-thoracic <code>1.25 mL/kg</code> of <code>0.125–0.25%</code> bupivacaine or <code>0.2%</code> ropivacaine; the interscalene block under anaesthesia requires experience and a specific indication [[K7 s. 1704–1706]].</li>
    <li>In sedation, general anaesthesia standards apply; chloral hydrate (arrhythmia, 8–11 h) is a poor choice, midazolam is reversed with flumazenil, propofol is given by a trained team with close monitoring, and IN dexmedetomidine is effective in imaging [[K7 s. 1706–1707]].</li>
    <li>Laryngospasm (<code>1:50</code>, most often at <code>1–3 months</code>) is prevented by fully awake/deep extubation and treated with PPV + jaw thrust → propofol/lidocaine → IV suxamethonium <code>0.5–1 mg/kg</code>; croup appears within <code>≤3 hours</code> and is managed with <strong>dexamethasone + nebulised racemic adrenaline</strong> [[K7 s. 1708–1709]].</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="19c"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/19b">← Previous: Paediatric risk, preoperative preparation, induction and airway</a>
    <a href="#/dersler/klinik/19d">Next: Neonatal surgical emergencies (CDH, TEF, pylorus) and special paediatric situations →</a>
  </nav>
</section>
`,
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl19c-1'] = soru(
    1,
    'Which of the following statements about paediatric perioperative fluid therapy, blood volume and transfusion principles are true?',
    'K7 Chapter 42 · Paediatric anaesthesia',
    [
      {
        t: 'In a 5 kg infant who has had no fluids for 4 hours, a fasting deficit of 80 mL has accumulated by the 4:2:1 rule, and half of it is added to the maintenance in the first hour, giving a total of 60 mL.',
        d: true,
        n: 'True. 5 kg × 4 mL/kg/h × 4 h = 80 mL deficit; in the first hour half of it (40 mL) is added to the hourly maintenance (20 mL) to give 60 mL, and 40 mL each is given in the 2nd and 3rd hours [[K7 s. 1702]].'
      },
      {
        t: 'Infants respond to dehydration like adults, first with marked tachycardia, and blood pressure falls only at a very late stage.',
        d: false,
        n: 'False. Unlike adults, infants respond to dehydration with a fall in blood pressure without an increase in heart rate [[K7 s. 1702]].'
      },
      {
        t: 'Because neonates have a limited capacity to excrete a sodium load, D5 1/4 NS may be more appropriate than D5 1/2 NS for maintenance therapy.',
        d: true,
        n: 'True. Neonates have a limited capacity to handle a sodium load, so D5 1/4 NS is considered more appropriate for maintenance [[K7 s. 1702]].'
      },
      {
        t: 'In a healthy term infant, the haematocrit of 55% at birth physiologically falls to about 30% at 3 months.',
        d: true,
        n: 'True. In a term infant, haematocrit falls from 55% at birth to 30% at 3 months and rises to 35% at 6 months. Over the same period, HbA replaces HbF [[K7 s. 1703]].'
      },
      {
        t: 'In a paediatric patient, 1 unit of platelets per 10 kg of body weight raises the platelet count by about 5,000/µL.',
        d: false,
        n: 'False. For every 10 kg of body weight, 1 unit of platelets raises the platelet count by about 50,000/µL; the cryoprecipitate dose is also 1 unit/10 kg [[K7 s. 1703]].'
      }
    ]
  );

  VERI.sorular['kl19c-2'] = soru(
    2,
    'Which of the following statements about paediatric caudal anaesthesia, regional blocks and sedation outside the operating theatre are true?',
    'K7 Chapter 42 · Paediatric anaesthesia',
    [
      {
        t: 'Urinary retention after a single-shot caudal anaesthetic is a problem in almost all children, requiring routine urinary catheterisation.',
        d: false,
        n: 'False. According to K7, urinary retention is not a problem after a single-shot caudal anaesthetic [[K7 s. 1705]].'
      },
      {
        t: 'If the loss-of-resistance technique is to be used in a paediatric caudal block, the glass syringe should be filled with saline rather than air to prevent the risk of air embolism.',
        d: true,
        n: 'True. Because of the possibility of air embolism, saline rather than air is used for loss of resistance; after the sacrococcygeal membrane the needle angle is lowered and the needle is advanced a few mm [[K7 s. 1704]].'
      },
      {
        t: 'Adding morphine 25 mcg/kg to the caudal local anaesthetic solution prolongs analgesia in inpatients and does not increase the risk of delayed respiratory depression.',
        d: false,
        n: 'False. Morphine (25 mcg/kg) or hydromorphone (6 mcg/kg) prolongs the duration of analgesia but increases the risk of delayed postoperative respiratory depression [[K7 s. 1705]].'
      },
      {
        t: 'Because of the risk of rare intramedullary injection in anaesthetised children, the interscalene block is routinely the first choice ahead of the axillary block.',
        d: false,
        n: 'False. Axillary, supraclavicular and infraclavicular blocks are recommended. Given rare reports of intramedullary injection in adults, interscalene block should be reserved for procedures that require it, such as upper shoulder surgery, and performed only by clinicians experienced in ultrasound guidance [[K7 s. 1706]].'
      },
      {
        t: 'Chloral hydrate is not a good choice for paediatric sedation because of its long half-life of 8–11 hours and its tendency to cause arrhythmias at moderate sedation doses.',
        d: true,
        n: 'True. Chloral hydrate has a slow onset (≤60 min), causes prolonged somnolence and can cause cardiac arrhythmias at high doses [[K7 s. 1707]].'
      }
    ]
  );

  VERI.sorular['kl19c-3'] = soru(
    3,
    'Which of the following statements about paediatric laryngospasm, post-intubation croup and postoperative pain management are true?',
    'K7 Chapter 42 · Paediatric anaesthesia',
    [
      {
        t: 'The safest time to extubate in terms of laryngospasm risk is during the light plane of anaesthesia between deep anaesthesia and full wakefulness.',
        d: false,
        n: 'False. Extubation in the intermediate/light plane of anaesthesia between fully awake and deep is generally accepted to be more dangerous [[K7 s. 1708]].'
      },
      {
        t: 'Laryngospasm develops in about 1 of every 50 paediatric anaesthetics and is seen most often in infants aged 1–3 months.',
        d: true,
        n: 'True. Laryngospasm arises from superior laryngeal nerve stimulation at a frequency of ~1:50 and most often in infants aged 1–3 months [[K7 s. 1708]].'
      },
      {
        t: 'Because patient-controlled analgesia (PCA) is safe in children only above 12 years of age, only a continuous opioid infusion should be chosen in young children.',
        d: false,
        n: 'False. With appropriate maturity and education, PCA can be used successfully even in children as young as 5 years; a continuous infusion increases the risk of respiratory depression [[K7 s. 1709]].'
      },
      {
        t: 'If laryngospasm persists despite conservative measures and the patient has no intravenous access, intramuscular suxamethonium 4–6 mg/kg may be given with atropine.',
        d: true,
        n: 'True. If there is no IV access, IM suxamethonium (4–6 mg/kg) with atropine is the accepted rescue option [[K7 s. 1708]].'
      },
      {
        t: 'Post-intubation croup appears later than laryngospasm but almost always develops within 3 hours after extubation.',
        d: true,
        n: 'True. Croup usually presents in children aged 1–4 years with oedema at the level of the cricoid within the first 3 hours after extubation. It is managed with IV dexamethasone and nebulised racemic adrenaline [[K7 s. 1708–1709]].'
      }
    ]
  );
})();
