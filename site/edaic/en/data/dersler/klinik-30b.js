VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl30b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['preop', 'Preoperative assessment'],
    ['havayolu', 'Position and airway'],
    ['apne', 'Safe apnoea time'],
    ['ventilasyon', 'PEEP, recruitment, extubation'],
    ['ilac', 'Drug dose: which weight?'],
    ['rejyonal', 'Aspiration, regional anaesthesia, monitoring'],
    ['postop', 'Operating table, fluids and postoperative care'],
    ['reop', 'Complications and reoperation'],
    ['gec', 'Long-term outcomes and other surgery'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/30b'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 30 · Lesson 30b · Miller supplement',
    baslik: 'Anaesthetic management, drug dosing and complications in obesity and bariatric surgery',
    lede: `In the obese patient, oxygen saturation can fall rapidly during apnoea. ${K8(362)} This lesson explains how positioning and pressure prolong safe apnoea time, which body weight to use for each drug and why reoperation after Roux-en-Y poses a distinct aspiration risk. ${K8('360–367')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl30b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl30b-preop">
  <h2>Preoperative assessment: two warnings for induction</h2>
  <p class="intro">On a sleep study, an apnoea–hypopnoea index (AHI) above 30 suggests rapid and severe desaturation, and a continuous positive airway pressure (CPAP) level above 10 suggests possible difficult mask ventilation. ${K8(360)}</p>
  ${sekil('uyku', 'What does the sleep study say about induction?', `The thresholds (AHI 30, CPAP 10) come from the source ${K8(360)}; the airway section is schematic.`)}
  <p>Bariatric surgery is the best available long-term treatment for morbid obesity. ${K8(360)} However, because several organ systems may be affected, every bariatric procedure carries a significant risk of morbidity and mortality. ${K8(360)} Preoperative risk stratification helps identify high-risk patients; the whole perioperative period is still planned in detail. ${K8(360)} With appropriate assessment, preparation and perioperative management, patients with known coronary artery disease (CAD) have morbidity and mortality rates comparable to those of patients without CAD. ${K8(360)}</p>
  <div class="cols">
    <div class="card"><h3>History and assessment</h3><ul>
      <li>Hypertension, diabetes, heart failure, obesity hypoventilation syndrome ${K8(360)}</li>
      <li>Weight history, previous operations and their outcomes; difficulty with the airway and vascular access, need for intensive care ${K8(360)}</li>
      <li>Dyspepsia may suggest <i>Helicobacter pylori</i> infection. ${K8(361)} If infection is found, standard treatment is given. ${K8(361)}</li>
    </ul></div>
    <div class="card"><h3>Recommended laboratory tests</h3><ul>
      <li>Fasting blood glucose, lipid profile ${K8(360)}</li>
      <li>Serum tests of renal and liver function ${K8(360)}</li>
      <li>Full blood count, ferritin, vitamin B12 ${K8(360)}</li>
      <li>Thyrotropin, 25-hydroxyvitamin D ${K8(360)}</li>
    </ul></div>
  </div>
  <p><b>Obstructive sleep apnoea (OSA).</b> Its effect on perioperative risk is debated; even so, most patients are screened with overnight oximetry, polysomnography or both. ${K8(361)} If CPAP is recommended, the patient is encouraged to start treatment at home and to continue it throughout the perioperative period. ${K8(361)} The ASA and the Society of Anesthesia and Sleep Medicine have published recommendations, based on the literature and expert opinion, for patients with a diagnosis and for undiagnosed but at-risk patients. ${K8(361)} In OSA, coexisting diseases may worsen the adverse respiratory effects of anaesthetics. ${K8(361)} Information on the risk from anaesthetic agents rests on case reports; few studies have assessed which management strategy is best. ${K8(361)} High-quality evidence is lacking on suitability for day surgery, the need for an overnight stay, the use of opioids and NSAIDs, and the effects of neck circumference and surgical approach on outcomes. ${K8(361)} For screening tools and outpatient selection, see <a href="#/dersler/klinik/21a">Lesson 21a</a>.</p>
  <p><b>Liver.</b> Dysfunction, especially non-alcoholic fatty liver disease, is common; the extent of liver disease affects both perioperative risk and outcome. ${K8(361)}</p>
  <div class="card"><h3>Conditions that may be accepted as contraindications to bariatric surgery ${K8(361)}</h3><ul>
    <li>Portal hypertension and cirrhotic liver disease ${K8(361)}</li>
    <li>Unstable CAD; severe OSA that cannot be controlled ${K8(361)}</li>
    <li>Uncontrolled psychiatric disorder; intellectual disability (IQ &lt; 60); inability to understand the operation ${K8(361)}</li>
    <li>Signs suggesting that the patient will not comply with postoperative restrictions; ongoing drug dependence ${K8(361)}</li>
    <li>Cancer with a low probability of 5-year survival ${K8(361)}</li>
  </ul><p>In most cases, managing the coexisting diseases before surgery can bring a very high risk down to an acceptable level. ${K8(361)}</p></div>
</section>

<section class="wrap blk ders-sec" id="kl30b-havayolu">
  <h2>Position and airway: ramp first, then the laryngoscope</h2>
  <p class="intro">In patients with obesity, positioning for laryngoscopy takes priority. In the ramped position, the ear is level with the sternum. ${K8('361–362')}</p>
  ${sekil('pozisyon', 'Ramp and pressure points', `Ramp and pressure points ${K8('361–363')}, table and supports ${K8(365)}.`)}
  <p>A ready-made positioning device can be used, or a ramp can be built from blankets and sheets. ${K8(362)} The ramp can make intubation with direct laryngoscopy easier. ${K8(362)} The comparison of the sniffing position, the neutral head position and the ramp is in <a href="#/dersler/klinik/02a">Lesson 02a</a>.</p>
  <h3>What predicts difficult intubation?</h3>
  <p>The difficulty is usually attributed to a short, thick neck, a large tongue and excess soft tissue in the pharynx. ${K8(361)} However, morbid obesity does not always mean difficult laryngoscopy. ${K8(361)} In studies, both the positions and the findings differ. ${K8('361–362')}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Studies of difficult laryngoscopy and intubation in obesity</caption>
    <thead><tr><th scope="col">Study and position</th><th scope="col">Finding</th></tr></thead>
    <tbody>
      <tr><td>Best sniffing position, regardless of BMI</td><td>Oropharyngeal Mallampati class and BMI may predict difficult laryngoscopy. ${K8(361)}</td></tr>
      <tr><td>Obese patients only; shoulders supported, head raised, neck extended</td><td>BMI was unrelated to difficult intubation; a high Mallampati score predicted "possible problems", yet 99 of 100 patients were intubated with direct laryngoscopy. ${K8(361)}</td></tr>
      <tr><td>Lean and obese patients; 30° semi-recumbent, head in the sniffing position</td><td>In the obese, the only independent risk factor was Mallampati III–IV (specificity 62%, positive predictive value 29%). According to the authors, intubation is more difficult in the obese. ${K8(362)}</td></tr>
      <tr><td>Ultrasound measurement of the distance from the skin to the anterior surface of the trachea at the level of the vocal cords; sniffing position</td><td>Only excess pretracheal soft tissue and neck circumference were associated. ${K8(362)} Thyromental distance, mouth opening, neck movement, Mallampati and OSA were unrelated. ${K8(362)}</td></tr>
      <tr><td>Meta-analysis of 35 studies; no airway pathology</td><td>Difficult intubation is three times as common in the obese; inadequate positioning may explain this. ${K8(362)}</td></tr>
      <tr><td>Ramp versus sniffing position in morbid obesity</td><td>Laryngeal view significantly better on the ramp. ${K8(362)}</td></tr>
      <tr><td>Morbidly obese; ramp</td><td>Mallampati III–IV and male sex were associated. ${K8(362)} OSA, neck circumference and BMI were unrelated. ${K8(362)}</td></tr>
    </tbody></table></div>
  <p>In every patient, look for a small mouth opening, large protruding teeth, limited neck movement and retrognathia. ${K8(362)} In bariatric surgery, videolaryngoscopy gives a better view of the glottis than direct laryngoscopy and shortens the time to intubation. ${K8(362)}</p>
  <p><b>An awake look when in doubt.</b> Direct laryngoscopy is performed under moderate sedation and topical anaesthesia. ${K8(362)} According to the laryngoscopic view, one proceeds either to intubation under general anaesthesia or to awake, sedated fibreoptic intubation. ${K8(362)} Emergency airway equipment, including a laryngeal mask and a fibreoptic bronchoscope, is kept ready. ${K8(362)}</p>
  <h3>Operative position and pressure</h3>
  <p>No evidence-based study shows that positioning complications are more common in the obese; even so, extra care is reasonable. ${K8(361)}</p>
  <ul>
    <li><b>Supine:</b> Even pressure on the gluteal muscles can lead to rhabdomyolysis, renal failure and death. ${K8(361)}</li>
    <li><b>Prone:</b> Gel pads and rolls may be overloaded. ${K8(361)} Pressure points must be checked. ${K8(361)} Skin damage can occur even in well-supported areas; in long operations, tissue necrosis and infection may develop. ${K8(361)}</li>
    <li><b>Lateral decubitus:</b> It is difficult to protect the dependent hip from pressure. ${K8(361)} Because of excess tissue in the axilla, an axillary roll may not fit or may not be needed. ${K8(361)}</li>
    <li><b>Lithotomy:</b> Standard leg supports may not bear the weight of the leg. ${K8(361)} To reduce the risk of pressure injury and compartment syndrome, the legs should stay suspended for as short a time as possible. ${K8(361)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl30b-apne">
  <h2>Safe apnoea time: the effect of position and pressure</h2>
  <p class="intro">After denitrogenation with 100% oxygen, SpO₂ falls to 90% in less than 3 minutes in the obese patient; in a patient with a normal BMI this takes 6 minutes. ${K8(362)}</p>
  ${sekil('apne', 'When does SpO₂ fall to the threshold?', `The end points and oxygen delivery methods of the studies may differ; times are compared only within the same study. ${K8('362–363')}`)}
  <p>Why is it so fast? Vital capacity, inspiratory capacity, expiratory reserve volume and functional residual capacity (FRC) are reduced. ${K8(362)} In the supine and decubitus positions, closing capacity approaches or falls within the range of lung volumes during tidal breathing. ${K8(362)} The compliance of both the lung and the respiratory system is low. ${K8(362)} The basic mechanics are covered in <a href="#/dersler/fizyoloji/86">Physiology 86</a>. With appropriate precautions, OSA does not independently increase the risk of desaturation at induction. ${K8(362)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>What was tried in preoxygenation, and what changed?</caption>
    <thead><tr><th scope="col">Intervention</th><th scope="col">Result</th></tr></thead>
    <tbody>
      <tr><td>10 cmH₂O CPAP during supine preoxygenation</td><td>Higher PaO₂ after intubation, less atelectasis ${K8(362)}</td></tr>
      <tr><td>CPAP during preoxygenation + PEEP and mechanical ventilation by mask after induction</td><td>Apnoea without hypoxaemia lengthens from 2 minutes to 3 minutes ${K8(362)}</td></tr>
      <tr><td>Supine, 3 minutes with 7.5 cmH₂O CPAP</td><td>Time for SpO₂ to fall to 90% unchanged ${K8(362)}</td></tr>
      <tr><td>No positive pressure, 25° head-up (back on a ramp)</td><td>Time to fall to 92% lengthens; PaO₂ just before induction is higher ${K8(362)}</td></tr>
      <tr><td>5 minutes of 50% oxygen/50% air after intubation, then the circuit is disconnected</td><td>Fall to 92% takes 2 minutes supine; 30 seconds longer with the back raised 30°, 1 minute longer in 30° reverse Trendelenburg ${K8(363)}</td></tr>
    </tbody></table></div>
  <p>30° reverse Trendelenburg also reduces the alveolar–arterial (A–a) oxygen gradient and the peak and plateau pressures, and increases total respiratory compliance. ${K8(363)} Impaired gas exchange is related to the waist–hip ratio and is more likely in morbidly obese men than in women. ${K8(362)}</p>
  <div class="card"><h3>The sequence at the chapter authors' institution ${K8(363)}</h3><ol>
    <li>Ramp before preoxygenation so that the chest is tilted 25–30°; then reverse Trendelenburg if needed ${K8(363)}</li>
    <li>100% oxygen with positive pressure for 3–5 minutes ${K8(363)}</li>
    <li>In a patient who uses CPAP at home, CPAP or pressure support by mask at the home pressure level; in others, 8–10 cmH₂O CPAP ${K8(363)}</li>
    <li>After induction, 8–10 cmH₂O PEEP; watch for hypotension ${K8(363)}</li>
  </ol><p>When the chapter was written, the authors reported that no published guideline specific to maintaining oxygenation and respiratory mechanics in this patient group existed. ${K8(363)}</p></div>
</section>

<section class="wrap blk ders-sec" id="kl30b-ventilasyon">
  <h2>Maintenance and extubation: open first, then keep open with PEEP</h2>
  <p class="intro">Gas-exchange units may close again during anaesthesia; applying PEEP after a recruitment manoeuvre is better than applying either alone. ${K8('362–363')}</p>
  ${sekil('peep', 'Alveoli under pneumoperitoneum: open and keep open', `The pressures come from the source ${K8(363)}; the drawing of the alveoli and diaphragm is schematic.`)}
  <ul>
    <li><b>Increasing tidal volume is not the answer:</b> A stepwise increase from 13 to 22 mL/kg does not improve gas exchange and raises airway pressure. ${K8(363)}</li>
    <li><b>10 cmH₂O PEEP:</b> Under neuromuscular blockade, the benefit in respiratory mechanics, PaO₂ and the A–a gradient is more marked in the obese than in normal-weight patients. ${K8(363)}</li>
    <li><b>Recruitment + PEEP:</b> Continuous inflation for 10 seconds up to 55 cmH₂O followed by PEEP prevents atelectasis and improves oxygenation. ${K8(363)}</li>
    <li><b>General anaesthesia</b> lowers vital capacity more in the obese patient than in the normal-weight patient. ${K8(363)}</li>
  </ul>
  <p><b>Pneumoperitoneum</b> increases pulmonary resistance and reduces dynamic compliance. ${K8(363)} During this, changing position, tidal volume or respiratory rate did not affect the A–a gradient. ${K8(363)} In one study, repeated recruitment with 50 cmH₂O followed by 12 cmH₂O PEEP increased PaO₂ but led to hypotension requiring a vasopressor. ${K8(363)} A PEEP of 15 ± 1 cmH₂O, which preserved normal FRC, also required the use of an intravascular volume expander. ${K8(363)} The general effects of laparoscopy are in <a href="#/dersler/klinik/05c">Lesson 05c</a>.</p>
  <p>Using PEEP together with the ramp during preoxygenation, induction and maintenance reduces the A–a gradient. ${K8(363)} Pressure support and BiPAP by mask also help to preserve oxygenation and respiratory mechanics. ${K8(363)}</p>
  <h3>Extubation sequence</h3>
  <ol>
    <li>Place the patient head-up before emergence. ${K8(363)}</li>
    <li>Fully reverse the neuromuscular blockade. ${K8(363)}</li>
    <li>Once spontaneous breathing starts, the patient can be kept on pressure support. ${K8(363)}</li>
    <li>If muscle strength is adequate, the patient is awake and obeys commands, extubation can be considered. ${K8(363)}</li>
    <li>Pressure support or CPAP by mask can be given immediately. ${K8(363)} Early PEEP and non-invasive ventilation improve respiratory function up to 24 hours later. ${K8(363)} CPAP is used during recovery, especially in patients for whom CPAP was recommended for OSA. ${K8(363)}</li>
  </ol>
  <div class="note plain"><b>Atlas note.</b> The book describes a sustained tetanic response or lifting the head for 5 seconds as tests of muscle strength ${K8(363)} but these tests do not exclude residual block. The current recommendation is a TOF ratio of ≥ 0.9 at the adductor pollicis on quantitative monitoring.</div>
</section>

<section class="wrap blk ders-sec" id="kl30b-ilac">
  <h2>Drug dosing: choose the right weight for each drug</h2>
  <p class="intro">In Miller, a drug is dosed by total body weight (TBW) or ideal body weight (IBW) according to its lipid solubility; lean body mass (LBM) is taken as roughly 120% of IBW. ${K8(364)}</p>
  ${sekil('doz', 'Dosing weight selector', `The weights are examples; LBM ≈ 1.2 × IBW and the drug–weight pairings come from the source. ${K8(364)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>The weight on which the dose is based, according to Miller</caption>
    <thead><tr><th scope="col">Drug</th><th scope="col">Initial</th><th scope="col">Maintenance or supplementary dose</th></tr></thead>
    <tbody>
      <tr><td>Propofol</td><td>IBW ${K8(364)}</td><td><b>TBW</b> ${K8(364)}</td></tr>
      <tr><td>Sufentanil</td><td>TBW ${K8(364)}</td><td><b>IBW</b> ${K8(364)}</td></tr>
      <tr><td>Remifentanil</td><td>IBW ${K8(364)}</td><td>No separate weight given</td></tr>
      <tr><td>Vecuronium, rocuronium</td><td>IBW ${K8(364)}</td><td>According to close neuromuscular monitoring ${K8(364)}</td></tr>
      <tr><td>Sugammadex</td><td>IBW (pharmacokinetics similar to rocuronium; see the note below) ${K8(364)}</td><td>—</td></tr>
      <tr><td>Midazolam, fentanyl, suxamethonium, cisatracurium</td><td>TBW ${K8(364)}</td><td>No separate weight given</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Atlas note.</b> The book doses sugammadex by IBW ${K8(364)} but the product information states that the dose is calculated from actual (total) body weight. Because IBW can cause underdosing and a risk of residual block, reversal should be confirmed with quantitative monitoring.</div>
  <p><b>The logic of the rule.</b> In the past, IBW was thought to be usable in place of lean weight. ${K8(364)} For hydrophilic drugs, LBM helps to estimate the weight to use. ${K8(364)} The volume of distribution of lipophilic drugs, especially benzodiazepines and barbiturates, changes in obesity. ${K8(364)} Procainamide and remifentanil are exceptions: Miller reports no relationship between the volume of distribution of these drugs and lipophilicity. ${K8(364)}</p>
  <p>Calculation by TBW may give a larger dose of benzodiazepine, fentanyl or sufentanil. ${K8(364)} The dose is therefore adjusted to the desired clinical effect. ${K8(364)} However, less propofol is needed to induce anaesthesia than actual body weight would suggest. ${K8(364)} The basic-sciences source recommends IBW or lean weight for midazolam and fentanyl boluses; the pharmacokinetic background of the difference is in <a href="#/dersler/fizyoloji/86">Physiology 86</a>. [[K1 s. 428]]</p>
  <ul>
    <li><b>Depth of block matters more than the choice of drug.</b> In morbid obesity, complete block improves surgical conditions and facilitates mechanical ventilation. ${K8(364)}</li>
    <li><b>Exaggerated response in OSA:</b> Opioids, propofol and benzodiazepines can reduce pharyngeal tone and obstruct the airway. ${K8(363)} Inhalational agents reduce the ventilatory response to CO₂, especially in children with tonsillar hypertrophy. ${K8(363)}</li>
    <li><b>Paediatric data:</b> Apnoea developed in half of the spontaneously breathing intubated children with a history of OSA after 0.5 µg/kg IV fentanyl. ${K8('363–364')} Until proven otherwise, the same caution is applied to the obese adult. ${K8('363–364')}</li>
    <li>Miller gives the α₂-agonist <b>dexmedetomidine</b> as an example for preserving respiration. ${K8(364)} A faster return to baseline breathing is a theoretical advantage. ${K8(364)}</li>
    <li><b>Volatile agent:</b> Chosen according to the blood–gas and fat–blood partition coefficients. ${K8(364)} Some data show that emergence with desflurane is faster and more consistent than with sevoflurane and propofol; others find the difference with sevoflurane clinically insignificant. ${K8(364)}</li>
    <li><b>Nitrous oxide:</b> Despite its analgesic contribution and rapid elimination, Miller prefers to avoid it. ${K8(364)} Oxygen requirements are high in obesity; bowel distension, of limited importance in short procedures, can make laparoscopic and robotic bariatric surgery difficult. ${K8(364)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl30b-rejyonal">
  <h2>Aspiration, regional anaesthesia and monitoring: the decision depends on the coexisting condition, not on weight</h2>
  <p class="intro">Obesity alone neither increases aspiration risk nor requires invasive monitoring; the epidural space is narrower, however, and the same drug spreads higher. ${K8(364)}</p>
  ${sekil('epidural', 'The same epidural volume, a higher block', `The width of the space and the level of spread are schematic; the source gives no figures. ${K8(364)}`)}
  <h3>Aspiration</h3>
  <p>Gastric fluid volume and pH are the same in an obese patient who has fasted and in an obese patient who drank up to 300 mL of clear fluid 2 hours before anaesthesia. ${K8(364)} No evidence has been found that body habitus predicts reflux during anaesthesia. ${K8(364)} In patients with diabetes, however, abdominal bloating, a feeling of fullness and female sex are associated with delayed gastric emptying. ${K8(364)}</p>
  <p>If there is another feature that increases risk, prophylaxis with acid-suppressing drugs (for example, a proton pump inhibitor) is considered; rapid sequence induction or awake fibreoptic intubation are also options. ${K8(364)}</p>
  <h3>Regional anaesthesia and epidural analgesia</h3>
  <ul>
    <li>Obstetric experience shows that epidural and spinal anaesthesia are safe and feasible in patients with a large body surface area. ${K8(364)}</li>
    <li>It is difficult to place the catheter, and the catheter may come out of the epidural space. ${K8(364)} A long needle or a special ultrasound probe may be needed. ${K8(364)}</li>
    <li>Because cephalad spread is increased, the dose is adjusted carefully; a high block causes more severe respiratory distress in the obese. ${K8(364)} Dose reduction per segment is in <a href="#/dersler/klinik/14c">Lesson 14c</a>.</li>
    <li>There is little evidence that epidural analgesia improves overall outcome. ${K8(364)} As laparoscopy has become widespread, the importance of this topic has declined. ${K8(364)} The most meaningful benefit is the smaller fall in vital capacity with thoracic epidural analgesia during open laparotomy. ${K8(364)}</li>
  </ul>
  <h3>Monitoring and vascular access</h3>
  <p>Coexisting diseases may require invasive monitoring. ${K8(364)} Because multiple coexisting diseases are common in bariatric surgery candidates, the rate of invasive monitoring is high. ${K8(364)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>What is added in which situation?</caption>
    <thead><tr><th scope="col">Situation</th><th scope="col">Approach</th></tr></thead>
    <tbody>
      <tr><td>No serious coexisting disease</td><td>Gastric bypass (GBP) can be performed safely with routine monitoring ${K8(364)}</td></tr>
      <tr><td>Serious disease such as pulmonary hypertension and cor pulmonale, or obesity hypoventilation syndrome</td><td>A pulmonary artery catheter or transoesophageal echocardiography may be needed ${K8(364)}</td></tr>
      <tr><td>Difficult peripheral venous access</td><td>A common reason for central venous access. ${K8(364)} Ultrasound guidance makes the procedure easier and may reduce complications ${K8(364)}</td></tr>
      <tr><td>The cuff does not fit properly</td><td>An arterial catheter may be needed; blood gases guide ventilation and extubation ${K8(364)}</td></tr>
      <tr><td>High risk of deep vein thrombosis and pulmonary embolism</td><td>Miller reports that a prophylactic inferior vena cava (IVC) filter has also been used before surgery ${K8(364)} ${K8(366)}</td></tr>
    </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl30b-postop">
  <h2>Table, fluids and postoperative care: supplemental oxygen can mask hypoventilation</h2>
  <p class="intro">Supplemental oxygen can delay the diagnosis of hypoventilation; capnometry is therefore critical in the morbidly obese patient after surgery. ${K8(365)}</p>
  ${sekil('monitor', 'Hypoventilation during supplemental oxygen therapy', `The waves and the trend are schematic; the source gives no figures. ${K8(365)}`)}
  <h3>Operating theatre and fluids</h3>
  <ul>
    <li>The table must bear the patient's weight. ${K8(365)} Inadequate load capacity endangers both the patient and the team. ${K8(365)} The patient can be strapped down during sedation and sleep; a sandbag-like pad placed underneath, together with the strap, can prevent sliding. ${K8(365)}</li>
    <li>Extra support may be needed on the arm board to hold the arm and shoulder in the anatomical position. ${K8(365)} If the arms are to be fixed at the sides, wide, padded arm sleds are used. ${K8(365)} Heat is best conserved with a forced-air warmer. ${K8(365)}</li>
    <li>Hypovolaemia can contribute to prolonged prerenal dysfunction and acute tubular necrosis. ${K8(365)} Miller reports that more fluid than in normal-weight patients may be needed. ${K8(365)} In the example cited, 3–4 L of crystalloid may be needed even in a 2–3 hour procedure. ${K8(365)}</li>
    <li>A retrospective study at a single centre found an incidence of about 2% for primary acute renal failure after surgery. ${K8(365)} The risk is increased by BMI > 50 kg/m², long surgery, a history of renal disease and perioperative hypotension. ${K8(365)}</li>
  </ul>
  <h3>Analgesia</h3>
  <p>Neither intravenous patient-controlled analgesia (PCA) nor thoracic epidural analgesia is clearly superior to the other; the choice may be guided by whether the technique is open or laparoscopic. ${K8(365)} Miller's team prefers epidural in open GBP, reports about 80% success in the super-obese and recommends testing the epidural before induction. ${K8(365)}</p>
  <p>In most patients, a reasonable option is wound infiltration + opioid PCA + non-opioid drugs. ${K8(365)} Local anaesthetic can be given pre-emptively before the incision. ${K8(365)} Paracetamol (oral, IV), NSAIDs, low-dose ketamine and dexmedetomidine reduce opioid requirements and side effects. ${K8(365)}</p>
  <h3>Recovery and ward</h3>
  <ul>
    <li><b>Respiration:</b> At the authors' centre: continuous qualified nursing care in the same unit, CPAP or BiPAP for as long as possible, pulse oximetry and end-tidal CO₂ monitoring. ${K8(365)}</li>
    <li><b>Difficult airway marking:</b> The wristband, bed, file and electronic record are marked. ${K8(365)} A note left in the room by the anaesthetist tells the resuscitation team that intubation was difficult and by which method the airway was secured. ${K8(365)}</li>
    <li><b>Nausea and vomiting:</b> May delay discharge from the recovery unit. ${K8(365)} Intra-abdominal surgery increases the risk, and gastric manipulation may also contribute. ${K8(365)} Multimodal prophylaxis with ondansetron, dexamethasone and, if not contraindicated, a scopolamine patch aims to prevent aspiration and wound and anastomotic dehiscence. ${K8(365)}</li>
    <li><b>ERAS:</b> Preoperative education, short fasting, multimodal analgesia and antiemetics, avoiding excess fluid, early mobilisation and feeding, incentive spirometry. ${K8(365)} After sleeve gastrectomy, median stay fell from 2 days to 1 day, with no change in complications and readmission. ${K8(365)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl30b-reop">
  <h2>Complications and reoperation: a pouch without a pylorus cannot stop reflux</h2>
  <p class="intro">If the small bowel becomes obstructed after Roux-en-Y GBP, its contents can flow back into the gastric pouch, because there is no pylorus in between to prevent it. ${K8(366)}</p>
  ${sekil('roux', 'Obstructed Roux-en-Y: from pouch to aspiration, from tube to suture line', `The anatomy is simplified. ${K8(366)}`)}
  <p>Bariatric surgery is considered safe; even so, reoperation during the admission is closely related to the risk of death. ${K8(365)} Bowel leak has also led to many deaths. ${K8(365)} Other risk factors are advanced age, extreme obesity, poor physical capacity, congestive heart failure and renal failure. ${K8(365)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Laparoscopic and open surgery</caption>
    <thead><tr><th scope="col">Outcome</th><th scope="col">Laparoscopic</th><th scope="col">Open</th></tr></thead>
    <tbody>
      <tr><td>In-hospital death (bariatric surgery)</td><td>0.17% ${K8(365)}</td><td>0.79% ${K8(365)}</td></tr>
      <tr><td>Morbidity (GBP)</td><td>3.4% ${K8(365)}</td><td>7.4% ${K8(365)}</td></tr>
      <tr><td>Reoperation (GBP)</td><td>3.6% ${K8(365)}</td><td>4.9% ${K8(365)}</td></tr>
      <tr><td>Mean stay (GBP)</td><td>2 days ${K8(365)}</td><td>3 days ${K8(365)}</td></tr>
    </tbody></table></div>
  <p>In-hospital morbidity falls into four clusters: wound, gastrointestinal, pulmonary and cardiovascular. ${K8(365)} Laparoscopy markedly lowers the rate in every cluster. ${K8(365)}</p>
  <div class="cols">
    <div class="card"><h3>Early complications ${K8(366)}</h3><ul>
      <li>Bleeding, dehydration ${K8(366)}</li><li>Infection, peritonitis, pneumonia ${K8(366)}</li><li>Anastomotic leak, perforation ${K8(366)}</li><li>Bowel obstruction ${K8(366)}</li><li>Deep vein thrombosis, pulmonary embolism ${K8(366)}</li><li>Death ${K8(366)}</li>
    </ul></div>
    <div class="card"><h3>Late complications ${K8(366)}</h3><ul>
      <li>Anorexia, feeding problems, deficiency of fat-soluble vitamins and B12 ${K8(366)}</li><li>Cholelithiasis, cholecystitis, pancreatitis ${K8(366)}</li><li>Dilatation or stenosis of the pouch, marginal ulcer ${K8(366)}</li><li>Gastro-oesophageal reflux, dysphagia ${K8(366)}</li><li>Incisional herniation, small bowel obstruction ${K8(366)}</li>
    </ul></div>
  </div>
  <div class="note plain"><b>Atlas note.</b> The book's box lists B12 among the fat-soluble vitamin deficiencies ${K8(366)} but B12 is water-soluble.</div>
  <p><b>The most common causes of reoperation</b> are intra-abdominal bleeding, anastomotic leak, suture line dehiscence, small bowel obstruction and deep wound infection; in all of them, laparotomy under general anaesthesia may be needed. ${K8('365–366')} Despite thromboprophylaxis, deep vein thrombosis or embolism can develop, and anaesthesia may be needed for a vena cava filter. ${K8(366)} In open bariatric surgery, the risk of venous thromboembolism is higher in men and in patients with lower-limb oedema or pulmonary hypertension. ${K8(366)}</p>
  <h3>Anaesthetic plan for early reoperation</h3>
  <ol>
    <li><b>Open the previous anaesthetic record:</b> the position and technique that worked for the airway. ${K8(366)}</li>
    <li><b>Look for hypovolaemia:</b> blood loss, inadequate fluids, vasodilatation, and insensible fluid losses from fever and infection. ${K8(366)}</li>
    <li><b>Assess aspiration risk:</b> postoperative ileus, small bowel obstruction and the absence of a pylorus between the pouch and the Roux limb. ${K8(366)}</li>
    <li><b>Make the decision on emptying the pouch with the surgeon:</b> In obstruction, a nasogastric or orogastric tube carefully placed just before induction can reduce the pressure; it may disrupt the new but intact suture line. ${K8(366)} A separated line can be repaired at laparotomy, and the tube can be left in for drainage. ${K8(366)}</li>
    <li><b>Prepare for prolonged ventilation:</b> determined by the extent of surgery, fluid and blood requirements, severity of peritonitis, sepsis and other ongoing risks. ${K8(366)}</li>
    <li><b>Review the analgesia plan:</b> The requirement may differ from the first operation. ${K8(366)} In a patient with sufficiently stable haemodynamics, an epidural catheter can be placed before induction; it is especially valuable in the obese patient having a laparotomy. ${K8(366)}</li>
  </ol>
</section>

<section class="wrap blk ders-sec" id="kl30b-gec">
  <h2>Long-term outcomes and other surgery: effects can persist after weight loss</h2>
  <p class="intro">In severe malnutrition, albumin falls and the albumin-bound fraction of drugs decreases; the anaesthetic regimen is adjusted accordingly. ${K8(366)}</p>
  ${sekil('albumin', 'Free drug when albumin falls', `The molecule counts are schematic. ${K8(366)}`)}
  <div class="cols">
    <div class="card"><h3>Protein–energy malnutrition</h3><p>Weight loss may be too rapid or go beyond the target. ${K8(366)} Steatorrhoea, severe diarrhoea, hypoalbuminaemia, marasmus, oedema and hyperphagia may be seen. ${K8(366)} In severe cases, enteral or parenteral nutrition may be needed, and excessive weight loss and hypoalbuminaemia may warrant surgical revision. ${K8(366)}</p></div>
    <div class="card"><h3>Neurological complications</h3><p>After GBP, polyneuropathy, polyradiculoneuropathy, myelopathy, encephalopathy and optic neuropathy can develop. ${K8(366)} Myelopathy is the most common and appears after about 10 years; B12 and copper deficiency accompany it. ${K8(366)} These patients may have marked nutritional deficiencies, but no specific deficiency profile associated with the other neurological presentations has been found. ${K8(366)}</p></div>
  </div>
  <p>Neurological symptoms usually do not require repeat surgery, but they are assessed as a new or additional coexisting disease. ${K8(366)}</p>
  <p><b>Patients presenting weeks or years later.</b> Anastomotic stricture or ulcer, ventral hernia, gastrogastric fistula, severe reflux and small bowel obstruction may require repeat surgery. ${K8(366)} The patient may also present for removal of excess skin, liposuction, or adjustment or removal of a gastric band. ${K8(366)} Review the previous anaesthetic record for details of airway management and analgesia. ${K8(366)} The weight lost and the improvement in diabetes, hypertension and OSA can change the plan considerably. ${K8(366)}</p>
  <h3>The obese patient in non-bariatric surgery</h3>
  <p>Few studies have examined morbidity in this area. ${K8('366–367')} In a series of 6336 patients (Dindo et al.), the frequency and severity of complications after elective general surgery did not differ in the obese, apart from wound infection; the types of complication were also similar. ${K8(367)} Other studies also show that wound infection is increased in the obese. ${K8(367)} The independent risk factors were the magnitude of surgery and open surgery. ${K8(367)} In gynaecological, orthopaedic, cardiovascular, urological and transplant surgery, there are studies reporting increased risk and others reporting no change. ${K8(367)} The idea that the risk is high may arise in part from a perception created by technical difficulties. ${K8(367)}</p>
  <p>Miller reports that laparoscopic cholecystectomy in morbidly obese patients takes 25% longer than the open procedure. ${K8(367)} The much lower rate of wound infection still favours laparoscopy. ${K8(367)}</p>
</section>

<section class="wrap blk ders-sec" id="kl30b-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Three questions on airway and oxygenation, drug dosing and induction, and the postoperative period and reoperation.</p>
  <div data-viz="mtf" data-q="kl30b-1"></div>
  <div data-viz="mtf" data-q="kl30b-2"></div>
  <div data-viz="mtf" data-q="kl30b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl30b-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>Assess a patient who needs a repeat laparotomy for small bowel obstruction shortly after Roux-en-Y gastric bypass. ${K8(366)} Describe your anaesthetic management.</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Rapid assessment:</strong> Airway position and technique in the previous anaesthetic record; hypovolaemia (bleeding, inadequate fluids, fever, vasodilatation) and sepsis. ${K8(366)} A continuous positive airway pressure (CPAP) level above 10 means possible difficult mask ventilation. ${K8(360)}</li>
    <li><strong>Aspiration:</strong> Ileus, obstruction and the absence of a pylorus at the pouch outlet increase the risk. ${K8(366)} I would discuss pouch decompression before induction with the surgeon, together with the suture line risk. ${K8(366)} I would consider rapid sequence induction or awake fibreoptic intubation. ${K8(364)}</li>
    <li><strong>Position and preoxygenation:</strong> Ramp with the chest at a 25–30° tilt and ear–sternum alignment, reverse Trendelenburg if needed; 100% oxygen for 3–5 minutes. ${K8('362–363')} In the authors' protocol, the home pressure is used in those who use CPAP at home. ${K8(363)}</li>
    <li><strong>Dosing weight:</strong> I would base initial doses of propofol and rocuronium on IBW and those of suxamethonium and fentanyl on TBW. I would titrate fentanyl to effect. ${K8(364)}</li>
    <li><strong>Ventilation:</strong> Recruitment + PEEP instead of a large tidal volume; I would monitor for hypotension and be ready to give fluids and a vasopressor. ${K8(363)}</li>
    <li><strong>Monitoring and analgesia:</strong> An arterial catheter if the cuff does not fit; central access under ultrasound if venous access is difficult. ${K8(364)} If haemodynamics are sufficiently stable, an epidural before induction can be considered. ${K8(366)}</li>
    <li><strong>Afterwards:</strong> The possibility of prolonged ventilation if there is sepsis and peritonitis. ${K8(366)} Extubation awake, head-up and with full reversal; ${K8(363)} then end-tidal CO₂ monitoring. ${K8(365)}</li>
  </ol>
  <div class="note"><b>Draw/Describe.</b> Draw the patient on the ramp from the side: the horizontal ear–sternum line and the 25–30° chest tilt. ${K8('362–363')} Add the Roux-en-Y beside it: the small pouch, the gastrojejunostomy, the absence of a pylorus at the pouch outlet and an arrow of reflux from the obstruction back into the pouch. ${K8(366)}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) What changes the apnoea time in the obese patient, and what does the evidence say? ${K8('362–363')} (2) Which weights are used for the initial and maintenance doses of propofol and sufentanil? ${K8(364)} (3) Does every obese patient need rapid sequence induction? ${K8(364)} (4) Why do you want capnometry in a patient receiving supplemental oxygen? ${K8(365)} (5) Which neurological complications do you look for in a patient who had GBP years ago? ${K8(366)}</div>
</section>

<section class="wrap blk ders-sec" id="kl30b-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>AHI > 30 is a warning of rapid desaturation, and CPAP > 10 a warning of possible difficult mask ventilation. ${K8(360)}</li>
    <li>On the ramp, the ear is level with the sternum; the chest is tilted 25–30°. ${K8('362–363')} For preoxygenation with 100% oxygen for 3–5 minutes, the authors use the home pressure in those who use CPAP at home, and 8–10 cmH₂O CPAP in the others. ${K8('362–363')}</li>
    <li>During laparoscopy, patients required a vasopressor with recruitment at 50 cmH₂O and PEEP of 12 cmH₂O in one study, and volume support with PEEP of 15 ± 1 cmH₂O in another. ${K8(363)}</li>
    <li>Dosing weights for initial doses in Miller: propofol, rocuronium, vecuronium and remifentanil IBW; suxamethonium, cisatracurium, midazolam, fentanyl and sufentanil TBW. ${K8(364)} For maintenance, propofol switches to TBW and sufentanil to IBW. ${K8(364)} For sugammadex, see the product information warning above.</li>
    <li>Obesity alone is neither an aspiration risk nor a reason for invasive monitoring. ${K8(364)}</li>
    <li>Supplemental oxygen can mask hypoventilation; capnometry is added to postoperative monitoring. ${K8(365)}</li>
    <li>During reoperation after Roux-en-Y, the absence of a pylorus at the pouch outlet puts the patient at risk of aspiration; the decision on a tube is made with the surgeon because of the risk to the suture line. ${K8(366)}</li>
    <li>In the late period, bear in mind myelopathy with B12 and copper deficiency, and reduced drug binding with hypoalbuminaemia. ${K8(366)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="30b"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/30a">← Obesity classification, metabolic syndrome, sleep apnoea and bariatric surgical techniques</a>
    <a href="#/dersler/klinik/31">Next: Anaesthesia for robotic surgery: system safety, physiological effects and multispecialty management →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl30b-1'] = soru(1, 'Which of the following are true for the airway and perioperative oxygenation in the morbidly obese patient?', 'K8 C2 B58 · Airway and oxygenation', [
    { t: 'In the ramped position, the tip of the chin is aligned horizontally with the xiphoid process.', d: false, n: 'False. On the ramp, the ear is aligned with the sternum in the horizontal plane. [[K8 C2 s. 362]]' },
    { t: 'In apnoea after intubation, 30° reverse Trendelenburg lengthens the time for SpO₂ to fall to 92% by about 1 minute compared with the supine position.', d: true, n: 'True. The supine time is 2 minutes; raising the back 30° adds 30 seconds, and 30° reverse Trendelenburg adds 1 minute. [[K8 C2 s. 363]]' },
    { t: 'Increasing tidal volume from 13 to 22 mL/kg markedly improves gas exchange in the obese patient.', d: false, n: 'False. Gas exchange does not improve, and airway pressures rise. [[K8 C2 s. 363]]' },
    { t: 'Preoxygenation for 3 minutes with 7.5 cmH₂O CPAP in the supine position doubles the time for SpO₂ to fall to 90%.', d: false, n: 'False. This intervention did not change the time. [[K8 C2 s. 362]]' },
    { t: 'Applying PEEP after a recruitment manoeuvre gives better pulmonary protection than applying either alone.', d: true, n: 'True. Inflation up to 55 cmH₂O for 10 seconds followed by PEEP prevents atelectasis; alone, neither gives the same protection. [[K8 C2 s. 363]]' }
  ]);

  VERI.sorular['kl30b-2'] = soru(2, 'According to Miller, which of the following are true for drug dosing and induction in the obese patient?', 'K8 C2 B58 · Drugs and induction', [
    { t: 'The dose of suxamethonium and cisatracurium is determined by total body weight.', d: true, n: 'True. The initial dose of midazolam, fentanyl and sufentanil is also based on total weight. [[K8 C2 s. 364]]' },
    { t: 'The maintenance dose of propofol is adjusted to ideal body weight.', d: false, n: 'False. The initial dose of propofol is based on ideal body weight and the maintenance dose on total body weight. The reverse applies to sufentanil. [[K8 C2 s. 364]]' },
    { t: 'Lean body mass is generally calculated as about 120% of ideal body weight.', d: true, n: 'True. This weight is useful for adjusting the dose of hydrophilic drugs. [[K8 C2 s. 364]]' },
    { t: 'Obesity alone requires rapid sequence induction.', d: false, n: 'False. Obesity does not in itself increase the risk; prophylaxis and rapid sequence induction are considered in those with an additional risk factor. [[K8 C2 s. 364]]' },
    { t: 'The same epidural dose can spread higher in the obese patient than in the normal-weight patient.', d: true, n: 'True. The epidural space is smaller; the dose given through the catheter is therefore carefully titrated. [[K8 C2 s. 364]]' }
  ]);

  VERI.sorular['kl30b-3'] = soru(3, 'According to the data cited by Miller, which of the following are true for the period after bariatric surgery?', 'K8 C2 B58 · Postoperative period and complications', [
    { t: 'Supplemental oxygen can delay the recognition of hypoventilation.', d: true, n: 'True. Capnometry is therefore critical in the postoperative monitoring of the morbidly obese patient. [[K8 C2 s. 365]]' },
    { t: 'In small bowel obstruction after Roux-en-Y, there is no pylorus to prevent bowel contents from flowing back into the gastric pouch.', d: true, n: 'True. This anatomical arrangement increases the risk of aspiration at induction for reoperation. [[K8 C2 s. 366]]' },
    { t: 'A nasogastric tube placed before induction carries no risk of disrupting a new, intact anastomotic line.', d: false, n: 'False. The tube reduces pouch pressure but may disrupt the new suture line; the decision is made together with the surgeon. [[K8 C2 s. 366]]' },
    { t: 'The most common neurological complication after gastric bypass is myelopathy, appearing after about 10 years.', d: true, n: 'True. Vitamin B12 and copper deficiency are seen in patients with myelopathy. [[K8 C2 s. 366]]' },
    { t: 'In-hospital mortality is higher in open bariatric surgery than in laparoscopic surgery.', d: true, n: 'True. The rates are 0.79% in open surgery and 0.17% in laparoscopic surgery. [[K8 C2 s. 365]]' }
  ]);
})();
