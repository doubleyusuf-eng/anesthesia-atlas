(function () {
  'use strict';

  VERI.sorular = VERI.sorular || {};

  function sekil(id, baslik, ekstra) {
    const ic = Array.isArray(ekstra)
      ? `<p class="viz-alt-metin">${baslik}:</p><ul>${ekstra.map((m) => `<li>${m}</li>`).join('')}</ul>`
      : `<p class="viz-alt-metin">${ekstra || baslik}</p>`;
    return `<div class="viz"><div class="viz-baslik">${baslik}</div><div data-viz="${id}">${ic}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  }

  SAYFALAR['dersler/klinik/19d'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 19 · Lesson 19d',
    baslik: 'Neonatal surgical emergencies and special paediatric conditions',
    lede: 'Prematurity, ROP and PCA apnoea thresholds, malrotation/volvulus, airway strategies for CDH and TEF, silo criteria for omphalocele/gastroschisis, pyloric stenosis, croup–epiglottitis–foreign body, tonsillectomy bleeding, trisomy 21, cystic fibrosis and scoliosis.',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">
  <a href="#/dersler/klinik/19d" data-scroll="kl19d-prematurite">Prematurity and volvulus</a>
  <a href="#/dersler/klinik/19d" data-scroll="kl19d-cdh-tef">CDH and TEF</a>
  <a href="#/dersler/klinik/19d" data-scroll="kl19d-karin">Gastroschisis, omphalocele and pyloric stenosis</a>
  <a href="#/dersler/klinik/19d" data-scroll="kl19d-havayolu-kbb">Croup, epiglottitis and ENT</a>
  <a href="#/dersler/klinik/19d" data-scroll="kl19d-sendrom">Down syndrome, CF and scoliosis</a>
  <a href="#/dersler/klinik/19d" data-scroll="kl19d-p1">Part I</a>
  <a href="#/dersler/klinik/19d" data-scroll="kl19d-p2">Part II</a>
  <a href="#/dersler/klinik/19d" data-scroll="kl19d-ozet">Summary</a>
</nav>

<section class="wrap blk ders-sec" id="kl19d-prematurite">
  <h2>Prematurity, retinopathy (ROP), postoperative apnoea and malrotation/volvulus</h2>
  <p class="intro">In premature neonates born before 37 weeks of gestation, organ immaturity demands strict thresholds for airway, fluids, oxygen titration, temperature and postoperative apnoea monitoring; midgut volvulus, in turn, is a true surgical emergency with high mortality.</p>

  <p><strong>Prematurity</strong> is defined as birth before <code>37 weeks of gestation</code> and differs from being below the <code>5th percentile</code> for weight at a given gestational age. The term <strong>small for gestational age (SGA)</strong> applies to both term and preterm infants [[K7 s. 1710]]. Premature infants, often weighing <code>&lt;1000 g</code>, may show hyaline membrane disease/RDS (effectively treated with exogenous surfactant), apnoeic episodes, bronchopulmonary dysplasia (BPD), patent ductus arteriosus (PDA), which may cause pulmonary oedema and heart failure through shunting, necrotising enterocolitis (NEC) secondary to shock/hypoxia, infection, hypothermia, intracranial haemorrhage, kernicterus and an increased frequency of congenital anomalies [[K7 s. 1710]].</p>

  <p>Current evidence on <strong>retinopathy of prematurity (ROP)</strong>, which causes progressive visual loss through fibrovascular proliferation of the retina, suggests that <strong>fluctuating oxygen levels</strong> may be more harmful than high oxygen tension alone [[K7 s. 1710]]. In addition, other major risk factors must be present for ROP, such as respiratory distress, apnoea, mechanical ventilation, hypoxia, hypercarbia, acidosis, heart disease, bradycardia, infection, TPN, anaemia and multiple blood transfusions [[K7 s. 1710]]. Oxygenation should be monitored continuously, particularly in infants with a postconceptional age (PCA) of <code>less than 44 weeks</code>, and oxygen should be mixed with air so as not to exceed the normal neonatal <code>PaO2 of 60–80 mm Hg</code>; excessively high inspired oxygen also predisposes to chronic lung disease [[K7 s. 1710–1711]]. Anaesthetic requirements are reduced in premature infants, and <strong>opioid-based anaesthetics</strong> are often preferred because pure volatile techniques are thought to cause myocardial depression [[K7 s. 1711]]. In addition, in immunosuppressed premature infants who receive frequent transfusions, only <strong>leucocyte-reduced red cell concentrate</strong> should be given to prevent transfusion-related CMV infection [[K7 s. 1711]].</p>

  <p><strong>Post-anaesthetic apnoea monitoring:</strong> Premature infants with a <strong>PCA <code>&lt;50 weeks</code></strong> at the time of surgery (<code>&lt;60 weeks</code> according to some authorities) are prone to obstructive and central apnoeic episodes for up to <code>24 hours</code> postoperatively; even term infants may rarely show apnoea after general anaesthesia [[K7 s. 1711]]. Risk factors for apnoea are low gestational age at birth, <strong>anaemia (<code>&lt;30%</code>)</strong>, hypothermia, sepsis and neurological abnormalities; <strong>IV caffeine (<code>10 mg/kg</code>)</strong> or aminophylline may reduce the risk [[K7 s. 1711]]. Therefore elective (especially day-case) procedures should be postponed until the PCA is <strong>at least <code>50 weeks</code></strong> (a <code>6-month</code> symptom-free period if there is a history of apnoea or BPD); if surgery cannot be delayed, in infants with a PCA <code>&lt;50 weeks</code> <strong>postoperative pulse oximetry monitoring for <code>12–24 hours</code> is mandatory</strong>, while infants with a PCA of <code>50–60 weeks</code> should be observed closely in the PACU for <strong>at least <code>2 hours</code></strong> [[K7 s. 1711]].</p>

  <p><strong>Intestinal malrotation and midgut volvulus:</strong> Malrotation, which allows abnormal rotation of the bowel around the superior mesenteric artery (SMA), occurs in about <code>1:500</code> live births and usually presents in infancy with bowel obstruction; entrapment of the duodenum by the ascending colon causes complete or partial duodenal obstruction [[K7 s. 1711–1712]]. <strong>Midgut volvulus</strong>, which rapidly compromises the blood supply to the bowel and progresses to infarction, is a true surgical emergency with a mortality that may reach <code>25%</code>; it is most common in infancy, and up to one third of cases occur in the first week of life; it typically presents with bilious vomiting, progressive abdominal distension and tenderness, metabolic acidosis, haemodynamic instability and bloody diarrhoea indicating bowel infarction (diagnosis is confirmed by upper GI imaging) [[K7 s. 1712]]. Surgery is the only definitive treatment (untwisting the volvulus, relieving the obstruction, resecting necrotic bowel). In simple obstruction caught before volvulus develops, NG/OG decompression, broad-spectrum antibiotics and fluid–electrolyte correction may be used, whereas in volvulus surgery must not be delayed [[K7 s. 1712]]. In these infants, who are at high risk of aspiration and are hypovolaemic and acidotic, <strong>rapid sequence induction (RSI) or awake intubation</strong> (depending on the size of the patient), opioid-based anaesthesia (most need postoperative ventilation), fluid resuscitation including blood products, correction of acidosis, and arterial/central catheters are helpful [[K7 s. 1712]]. Because bowel oedema may lead to <strong>abdominal compartment syndrome</strong> with primary closure (impairing ventilation, obstructing venous return and causing acute kidney injury), delayed fascial closure and, after <code>24–48 hours</code>, a <em>second-look</em> laparotomy to assess the viability of the remaining bowel may be required [[K7 s. 1712]].</p>

  <table class="tablo kl19d-tablo">
    <thead>
      <tr>
        <th>Clinical topic</th>
        <th>Definition or critical threshold</th>
        <th>Anaesthetic and postoperative decision</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>ROP and O2 titration</td>
        <td>PCA <code>&lt;44 weeks</code> continuous SpO2 monitoring; normal neonatal <code>PaO2 60–80 mm Hg</code> [[K7 s. 1710–1711]]</td>
        <td>Fluctuating O2 levels may be more harmful than excessive pressure; excessive FiO2 is avoided by mixing air/O2, which also reduces the risk of chronic lung disease [[K7 s. 1710–1711]]</td>
      </tr>
      <tr>
        <td>Post-anaesthetic apnoea</td>
        <td>PCA <code>&lt;50 weeks</code> (<code>60 weeks</code> according to some) obstructive/central apnoea in the first <code>24 hours</code> [[K7 s. 1711]]</td>
        <td>Elective surgery is postponed until PCA <code>≥50 weeks</code> (<code>6 months</code> symptom-free if history of BPD/apnoea); for early surgery <code>12–24 h</code> SpO2 (<code>≥2 h</code> PACU at <code>50–60 wk</code>) and IV caffeine <code>10 mg/kg</code> [[K7 s. 1711]]</td>
      </tr>
      <tr>
        <td>Malrotation &amp; Volvulus</td>
        <td><code>1:500</code> live births; <code>1/3</code> in the first week; mortality up to <code>25%</code> (bilious vomiting, bloody diarrhoea, shock) [[K7 s. 1711–1712]]</td>
        <td>Emergency RSI/awake intubation + opioid anaesthesia + correction of acidosis and resuscitation with blood products + arterial/central line; if oedema, delayed fascial closure and <code>24–48 h</code> <em>second-look</em> [[K7 s. 1712]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19d_prem_volv', 'Prematurity, postoperative apnoea thresholds and management of malrotation/volvulus', [
    'In prematurity (<37 wk), fluctuating O2 levels may pose a greater risk of ROP (monitor at PCA <44 wk, normal PaO2 60–80 mm Hg); only leucocyte-reduced blood is given.',
    'Elective surgery is postponed at PCA <50 wk; if early surgery is unavoidable, 12–24 h of SpO2 monitoring is mandatory (≥2 h PACU at 50–60 wk), and IV caffeine 10 mg/kg reduces the risk of apnoea.',
    'Midgut volvulus (25% mortality) is a true surgical emergency: RSI/awake intubation, correction of acidosis, opioid anaesthesia and delayed fascial closure + a second-look laparotomy at 24–48 h.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19d-cdh-tef">
  <h2>Congenital diaphragmatic hernia (CDH) and tracheo-oesophageal fistula (TEF)</h2>
  <p class="intro">In CDH the main problem is pulmonary hypoplasia and pulmonary hypertension rather than the mass effect of the herniated organs; in TEF, the success of anaesthesia depends on placing the tip of the endotracheal tube distal to the fistula but proximal to the carina.</p>

  <p><strong>Congenital diaphragmatic hernia (CDH)</strong> occurs in <code>1:3000–5000</code> live births; fetal bowel passes into the thorax, often through the left or right posterolateral foramen of <strong>Bochdalek</strong> or the anterior foramen of Morgagni, and <strong><code>90%</code> of cases are left-sided</strong> [[K7 s. 1713]]. It is often recognised on antenatal obstetric ultrasound; hypoxaemia at birth, a <strong>boat-shaped abdomen (<em>scaphoid abdomen</em>)</strong> and bowel in the thorax are typical; <strong>pulmonary hypoplasia</strong> (fewer alveoli/bronchioles, particularly ipsilateral, but with delayed maturation in both lungs) and bowel malrotation almost always accompany it [[K7 s. 1713]]. With severe pulmonary hypertension the mortality is <code>40–50%</code>, and cardiopulmonary compromise results mainly from pulmonary hypoplasia and pulmonary hypertension rather than from compression by the herniated organs [[K7 s. 1713]].</p>

  <p>Treatment aims at preoperative stabilisation with sedation, paralysis, moderate hyperventilation and pressure-limited ventilation; some centres accept <strong>permissive hypercapnia (postductal <code>PaCO2 &lt;65 mm Hg</code>)</strong> and mild hypoxaemia (preductal <code>SpO2 &gt;85%</code>) to reduce barotrauma, while high-frequency oscillatory ventilation (HFOV) may reduce barotrauma and inhaled nitric oxide may lower pulmonary pressure (no survival benefit has been shown) [[K7 s. 1713]]. Early repair may be performed once pulmonary hypertension has stabilised and right-to-left shunting is low; <strong>venoarterial ECMO</strong> may be used in cases that cannot be stabilised; prenatal intrauterine surgery has not improved outcomes [[K7 s. 1713]]. In the operating theatre the stomach should be emptied with a nasogastric tube and high positive-pressure ventilation should be avoided; after preoxygenation the neonate is usually intubated without a muscle relaxant, and maintenance is provided with a low concentration of volatile agent or opioid + muscle relaxant and O2-enriched air [[K7 s. 1713–1714]]. <strong>Nitrous oxide (N2O) is contraindicated</strong> because it expands bowel gas and worsens hypoxia; peak inspiratory pressure should be kept <strong><code>&lt;30 cm H2O</code></strong> if possible [[K7 s. 1714]]. A sudden fall in lung compliance, blood pressure or oxygenation during surgery is a sign of <strong>contralateral (most often right) pneumothorax</strong> and requires an urgent chest tube [[K7 s. 1714]]. If there is no umbilical artery catheter, blood gases are taken from a preductal artery; after repair through a subcostal incision on the affected side, <strong>attempting to inflate the ipsilateral hypoplastic lung aggressively is harmful</strong> [[K7 s. 1714]].</p>

  <p><strong>Tracheo-oesophageal fistula (TEF):</strong> Of the five anatomical types, <strong>Type IIIB, which accounts for <code>90%</code> of cases</strong>, is the combination of an upper oesophagus ending in a blind pouch and a lower oesophagus connected to the trachea [[K7 s. 1714–1715]]. With respiration, air escapes through the fistula into the stomach causing distension, while feeding causes choking, coughing and cyanosis (the <strong>three Cs</strong>: <em>choking, coughing, cyanosis</em>); the diagnosis is confirmed when a nasogastric catheter fails to pass into the stomach and coils in the upper pouch [[K7 s. 1714]]. Associated <strong>VATER</strong> (Vertebral, Anal atresia, TEF/EA, Radial dysplasia) or <strong>VACTERL</strong> (including cardiac and limb anomalies) anomalies are screened for, particularly cardiac ones; before surgery, aspiration pneumonia is prevented by head-up positioning, upper pouch suction, an oral-oesophageal tube, nil by mouth and, if necessary, gastrostomy under local anaesthesia; definitive surgery is usually delayed until the pneumonia has resolved with antibiotics [[K7 s. 1714]].</p>

  <p>Copious pharyngeal secretions should be suctioned frequently, <strong>positive-pressure ventilation should be avoided before intubation</strong> because gastric distension impairs lung expansion, and intubation is often performed <strong>awake and without a muscle relaxant</strong>; these infants are often dehydrated and malnourished [[K7 s. 1715]]. The key to successful management is positioning the ETT tip <strong>distal to the fistula and proximal to the carina</strong>; if the fistula opens directly into the carina or a main bronchus, the gastrostomy tube is vented intermittently to prevent excessive gastric distension; suctioning of the gastrostomy and the upper pouch tube prevents aspiration pneumonia [[K7 s. 1715]]. Division of the fistula and oesophageal anastomosis are performed through a right extrapleural thoracotomy in the left lateral position; because surgical retraction may occlude the left main bronchus, the <strong>precordial stethoscope is placed in the dependent (left) axilla</strong> (if SpO2 falls, the retracted lung is re-expanded), and continuous arterial blood pressure monitoring is used to detect the effects of compression of the great vessels, trachea, heart or vagus nerve, with <code>100% O2</code> and blood ready [[K7 s. 1715–1716]]. In the early postoperative period most infants remain intubated; since GORD, aspiration, tracheal compression and anastomotic leak may occur, <strong>neck extension and oesophageal instrumentation/suctioning, which could disrupt the surgical repair, must be strictly avoided</strong> [[K7 s. 1716]].</p>

  <div class="card">
    <p><strong>CDH and TEF operating theatre safety checklist:</strong></p>
    <ul>
      <li><strong>Ventilation limits in CDH:</strong> The stomach is emptied with an NG tube, high PPV is not given, and intubation without a muscle relaxant after preoxygenation is preferred; <strong>N2O is never used</strong> to prevent gas expansion in the bowel and hypoxia, and PIP is kept <code>&lt;30 cm H2O</code> [[K7 s. 1713–1714]].</li>
      <li><strong>Sudden collapse in CDH and after repair:</strong> A sudden fall in compliance, blood pressure or oxygenation points to a contralateral (usually right) pneumothorax and requires an urgent chest tube; after subcostal repair, efforts to forcibly expand the hypoplastic ipsilateral lung are harmful [[K7 s. 1714]].</li>
      <li><strong>Tube and retraction monitoring in TEF Type IIIB:</strong> The upper blind pouch is suctioned continuously/frequently, PPV is avoided before intubation; the ETT tip is placed <strong>distal to the fistula and proximal to the carina</strong> (intermittent gastrostomy venting if the fistula is at the carina/main bronchus), and a <strong>precordial stethoscope is placed in the dependent left axilla</strong> during right extrapleural thoracotomy [[K7 s. 1714–1715]].</li>
    </ul>
  </div>

  ${sekil('kl19d_cdh_tef', 'Management of congenital diaphragmatic hernia (CDH) and tracheo-oesophageal fistula (TEF)', [
    'CDH (90% left Bochdalek): Pulmonary hypoplasia + PHT (40–50% mortality); N2O contraindicated, PIP <30 cm H2O, sudden collapse = contralateral pneumothorax (chest tube); do not forcibly inflate the lung after repair!',
    'TEF Type IIIB (90%): 3 Cs + VATER/VACTERL screening; no PPV before intubation, awake intubation without a muscle relaxant; ETT tip distal to the fistula / proximal to the carina.',
    'In right thoracotomy (left side down), precordial stethoscope in the left axilla + arterial line; postoperative neck extension and oesophageal suctioning disrupt the anastomosis.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19d-karin">
  <h2>Gastroschisis, omphalocele and hypertrophic pyloric stenosis</h2>
  <p class="intro">In abdominal wall defects, primary closure may cause abdominal compartment syndrome, while in hypertrophic pyloric stenosis emergency surgery is never undertaken before hypochloraemic metabolic alkalosis and paradoxical aciduria have been corrected.</p>

  <p><strong>Gastroschisis and omphalocele</strong> are congenital abdominal wall defects causing herniation of the viscera [[K7 s. 1716]]. <strong>Omphalocele</strong> is located at the base of the umbilicus, has a protective <strong>hernia sac</strong> and is often associated with <strong>trisomy 21, diaphragmatic hernia, and cardiac and bladder malformations</strong> [[K7 s. 1716]]. <strong>Gastroschisis</strong>, in contrast, usually arises lateral to the umbilicus, has <strong>no hernia sac</strong> and is mostly an isolated finding; however, because the protective sac is absent, <strong>hypothermia, infection and dehydration are generally more severe in gastroschisis</strong> [[K7 s. 1716]]. After antenatal ultrasound diagnosis, elective caesarean section at <code>38 weeks</code> and immediate surgical repair may be performed; before induction the stomach is emptied with a nasogastric tube, intubation is performed awake or under anaesthesia, <strong>N2O is avoided</strong> and <strong>muscle relaxation</strong> is provided to place the bowel back into the abdomen [[K7 s. 1716]].</p>

  <p>Single-stage primary closure is often not recommended because it may cause <strong>abdominal compartment syndrome</strong>; staged closure with a temporary <strong>Silastic "silo"</strong> may be required, with complete closure after a few days [[K7 s. 1716]]. The recommended thresholds for staged closure are: <strong>an intragastric or intravesical pressure of <code>&gt;20 cm H2O</code>, a peak inspiratory pressure (PIP) of <code>&gt;35 cm H2O</code>, or an end-tidal CO2 rising to <code>&gt;50 mm Hg</code></strong>; the neonate is left intubated after the procedure and weaned in the ICU within <code>1–2 days</code> [[K7 s. 1716]].</p>

  <p><strong>Hypertrophic pyloric stenosis</strong> causes gastric outlet obstruction, and persistent vomiting leads to loss of K+, Cl-, H+ and Na+, resulting in <strong>hypochloraemic metabolic alkalosis</strong> [[K7 s. 1717]]. Although the kidneys initially try to compensate for the alkalosis by excreting <code>NaHCO3</code> in the urine, as hyponatraemia and dehydration progress the kidney begins to excrete H+ in order to retain sodium, and <strong>paradoxical aciduria</strong> appears [[K7 s. 1717]]. To correct fluid–ion deficits and alkalosis, hydration with <strong>sodium chloride solution with added potassium chloride</strong> rather than Ringer's lactate is essential [[K7 s. 1717]]. <strong>Pyloric stenosis surgery is never an emergency</strong>; surgery should be postponed until fluid and electrolyte disturbances have been fully corrected [[K7 s. 1717]]. Before induction the stomach should be aspirated with an NG/OG tube in both <strong>the supine and the lateral</strong> positions, and if a contrast study has been performed all contrast material should be evacuated [[K7 s. 1717]]. Given the high aspiration risk, awake intubation, IV RSI or, in selected patients, careful inhalation induction may be used; the brief pyloromyotomy may require muscle relaxation, and these neonates carry an increased risk of <strong>respiratory depression and hypoventilation</strong> in the recovery room because of persistent metabolic or <strong>CSF alkalosis</strong>, even when the arterial pH has returned to normal [[K7 s. 1717]].</p>

  <table class="tablo kl19d-tablo">
    <thead>
      <tr>
        <th>Neonatal condition</th>
        <th>Distinguishing pathophysiology</th>
        <th>Critical anaesthetic threshold / rule</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Omphalocele vs Gastroschisis</td>
        <td>Omphalocele: midline, with sac, trisomy 21/CHD common · Gastroschisis: lateral, no sac, severe heat/fluid loss [[K7 s. 1716]]</td>
        <td>Silo thresholds: intragastric/intravesical <code>&gt;20 cm H2O</code>, PIP <code>&gt;35 cm H2O</code>, EtCO2 <code>&gt;50 mm Hg</code>; no N2O [[K7 s. 1716]]</td>
      </tr>
      <tr>
        <td>Hypertrophic pyloric stenosis</td>
        <td>Loss of H+, Cl-, K+, Na+ through vomiting → hypochloraemic alkalosis + late paradoxical aciduria [[K7 s. 1717]]</td>
        <td>Not a surgical emergency! Correct fluid and electrolyte deficits with NaCl and KCl. Empty the stomach via an NG tube in both supine and lateral positions. Postoperative CSF alkalosis can cause hypoventilation [[K7 s. 1717]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19d_karin', 'Management of abdominal wall defects (omphalocele/gastroschisis) and pyloric stenosis', [
    'Omphalocele has a hernia sac and frequent associated anomalies, whereas gastroschisis has no sac, so hypothermia, infection and dehydration are more severe.',
    'If, in primary closure, the intragastric/intravesical pressure is >20 cm H2O, PIP >35 cm H2O or EtCO2 >50 mm Hg, staged closure with a Silastic silo is performed.',
    'Pyloric stenosis is not a surgical emergency: correct fluid and electrolyte deficits with NaCl and KCl and empty the stomach in both supine and lateral positions; postoperative CSF alkalosis may cause hypoventilation.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19d-havayolu-kbb">
  <h2>Infectious croup, foreign body, epiglottitis and ENT procedures</h2>
  <p class="intro">In upper airway emergencies even slight manipulation may convert partial obstruction to complete obstruction; in post-tonsillectomy bleeding, if the airway is not obstructed, intravascular volume is replaced first and rapid sequence induction follows.</p>

  <p><strong>Infectious croup</strong> is a slowly progressive condition, usually seen in children aged <code>3 months–3 years</code> after a viral URTI, involving the subepiglottic region (laryngotracheobronchitis), presenting with a barking cough and rarely requiring intubation [[K7 s. 1718]]. Treatment consists of oxygen, humidified air, <strong>nebulised racemic adrenaline (epinephrine)</strong> and <strong>IV dexamethasone (<code>0.25–0.5 mg/kg</code>)</strong>; progressive intercostal retraction, marked respiratory fatigue or central cyanosis is an indication for intubation [[K7 s. 1718]]. <strong>Foreign body aspiration</strong> most commonly has an acute onset at <code>6 months–5 years</code> (peanuts, coins, small batteries, screws, nails, drawing pins, toy parts; there may be no clear history): <strong>stridor</strong> is prominent with a supraglottic/glottic location and <strong>wheezing</strong> with a subglottic location [[K7 s. 1718]]. In particular, because lithium <strong>button batteries</strong> cause rapid, severe tissue burns owing to their large diameter and high voltage/current, aspiration or ingestion requires <strong>urgent removal</strong> [[K7 s. 1718]]. For a supraglottic object, careful inhalation induction + gentle upper airway endoscopy is used; for a subglottic one, RSI or inhalation followed by rigid/flexible bronchoscopy; close cooperation between surgeon and anaesthetist is essential [[K7 s. 1718–1719]].</p>

  <p><strong>Acute epiglottitis (supraglottitis)</strong> is a bacterial emergency classically seen at <code>2–6 years</code>, but thanks to the <em>H. influenzae</em> type B vaccine it is increasingly becoming a disease of adults; endotracheal intubation and antibiotics are life-saving [[K7 s. 1718]]. Rapidly progressive stridor, drooling, hoarseness, dysphagia, tachypnoea, chest retraction and a <strong>preference for sitting upright</strong> herald impending complete obstruction (the "thumb sign" on a lateral neck radiograph is specific but is often absent) [[K7 s. 1718–1719]]. Before induction preparations should be made for a possible <strong>tracheostomy</strong>, and <strong>laryngoscopy before anaesthesia must be strictly avoided</strong> so as not to trigger laryngospasm [[K7 s. 1719]]. With the patient sitting upright, inhalation induction with volatile + O2 is performed and an <strong>oral ETT <code>0.5–1 size</code> smaller</strong> than normal is placed (it may subsequently be exchanged for a nasal tube, which is better tolerated postoperatively; if intubation is impossible, emergency rigid bronchoscopy or a surgical airway is required) [[K7 s. 1719]].</p>

  <p><strong>Tonsillectomy, adenoidectomy and myringotomy:</strong> Lymphoid hyperplasia may cause upper airway obstruction, obligatory mouth breathing and, rarely, pulmonary hypertension with cor pulmonale; every child is considered to be at increased risk of perioperative airway problems [[K7 s. 1719]]. Surgery is postponed if acute infection or coagulopathy is suspected; an anticholinergic reduces secretions; with a history of obstruction/apnoea, inhalation induction without a muscle relaxant is chosen until it has been confirmed that the child can be ventilated with positive pressure, and an armoured tube or <strong>RAE tube</strong> that resists the mouth gag is selected [[K7 s. 1720]]. Transfusion is rarely needed, but occult blood loss must be kept in mind; because postoperative vomiting is common the stomach and pharynx are suctioned; although deep extubation reduces laryngospasm, <strong>awake extubation</strong> is generally preferred because of the aspiration risk; age <code>&lt;3 years</code>, sleep apnoea or a recent infection may require postoperative admission [[K7 s. 1720]]. Restlessness, pallor, tachycardia or hypotension in the PACU is a warning of bleeding: in re-operation for bleeding, if there is no immediate threat of airway obstruction, <strong>intravascular volume should be restored first</strong>, then the stomach emptied with an NG tube and <strong>RSI</strong> performed [[K7 s. 1720]]. In a very short (<code>10–15 min</code>) day-case procedure, <strong>myringotomy and tympanostomy tube</strong> placement, the time until the middle ear is vented is so short that, unlike in tympanoplasty, <strong>N2O diffusion is not a problem</strong>; if there is no blood loss, even IV access is often unnecessary (the causative organisms are usually bacterial: pneumococcus, <em>H. influenzae</em>, streptococci, <em>Mycoplasma pneumoniae</em>), and a face mask/LMA avoids intubation-related laryngospasm [[K7 s. 1720–1721]].</p>

  <table class="tablo kl19d-tablo">
    <thead>
      <tr>
        <th>Airway / ENT emergency</th>
        <th>Typical age and distinguishing clinical features</th>
        <th>Anaesthetic and surgical management</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Infectious croup (laryngotracheobronchitis)</td>
        <td><code>3 months–3 years</code>; slowly progressive barking cough after a viral URTI (subglottic involvement) [[K7 s. 1718]]</td>
        <td>O2 + humidity + nebulised racemic adrenaline + IV dexamethasone <code>0.25–0.5 mg/kg</code>; intubate for progressive retraction/fatigue/central cyanosis [[K7 s. 1718]]</td>
      </tr>
      <tr>
        <td>Foreign body &amp; Button battery</td>
        <td><code>6 months–5 years</code>; supraglottic/glottic <strong>stridor</strong>, subglottic <strong>wheezing</strong>; lithium button battery causes severe tissue burns [[K7 s. 1718]]</td>
        <td>Button battery is removed urgently; above, careful inhalation + gentle endoscopy; below, RSI/inhalation + rigid or flexible bronchoscopy [[K7 s. 1718–1719]]</td>
      </tr>
      <tr>
        <td>Acute epiglottitis (supraglottitis)</td>
        <td>Classically <code>2–6 years</code> (increased in adults after the Hib vaccine); rapid drooling, dysphagia, hoarseness, sitting upright [[K7 s. 1718–1719]]</td>
        <td>No laryngoscopy before induction; with tracheostomy preparation, sitting inhalation induction → oral ETT <code>0.5–1</code> size smaller (may later be changed to a nasal tube) [[K7 s. 1719]]</td>
      </tr>
      <tr>
        <td>Tonsillectomy bleeding</td>
        <td>Restlessness, pallor, tachycardia, hypotension (occult blood loss); age <code>&lt;3 years</code> and OSAS require admission [[K7 s. 1720]]</td>
        <td>If there is no active obstruction, <strong>IV volume first</strong>, then empty the stomach with an NG tube and intubate with RSI [[K7 s. 1720]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19d_usthavayolu', 'Acute upper airway emergencies, tonsillectomy and myringotomy in children', [
    'Laryngoscopy before induction is forbidden in epiglottitis; prepare for tracheostomy, induce anaesthesia by inhalation with the patient sitting upright, and use an oral ETT 0.5–1 size smaller than usual (later exchanged for a nasal tube).',
    'An aspirated or ingested lithium button battery must be removed immediately because it rapidly causes tissue burns; in post-tonsillectomy bleeding, volume first, then NG + RSI.',
    'In myringotomy, N2O diffusion is not a problem because of the short duration, and mask/LMA is preferred; a URTI on the day of surgery is common in children.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19d-sendrom">
  <h2>Trisomy 21 (Down syndrome), cystic fibrosis and scoliosis</h2>
  <p class="intro">Chromosomal, exocrine and spinal pathologies create distinct risks in paediatric anaesthesia, such as cervical instability, hidden shunts, viscous secretions, pulmonary hypertension associated with restrictive lung disease and neuromuscular hyperkalaemia.</p>

  <p><strong>Trisomy 21 (Down syndrome):</strong> A short neck, large tongue, irregular dentition, hypotonia, intellectual disability and <strong>atlanto-occipital instability</strong> are the main anatomical features of concern to the anaesthetist [[K7 s. 1721]]. <strong><code>40%</code> of patients have congenital heart disease</strong> (especially endocardial cushion defect and VSD), and subglottic stenosis, TEF, chronic lung infections and seizures also accompany it; neonates are often premature and SGA [[K7 s. 1721]]. Because of the anatomically difficult airway an <strong>ETT smaller than predicted for age</strong> is usually required, <strong>neck flexion must be avoided during laryngoscopy (atlanto-occipital dislocation!)</strong> because of congenitally lax ligaments, no air bubbles should be left in the IV line to prevent paradoxical air embolism through right-to-left shunts, and close monitoring should be provided because postoperative stridor/apnoea is common [[K7 s. 1721–1722]].</p>

  <p><strong>Cystic fibrosis:</strong> This genetic disease of the exocrine glands causes pneumonia, wheezing and bronchiectasis through thick, viscous secretions and reduced ciliary activity; on PFTs the residual volume and airway resistance are increased and the vital capacity and expiratory flow rate are decreased, and malabsorption may cause dehydration/electrolyte disturbance [[K7 s. 1722]]. It has been reported that using or not using an anticholinergic makes no obvious difference; in severe lung involvement <strong>inhalation induction may be prolonged</strong> [[K7 s. 1722]]. To avoid stimulating cough and mucus secretions, the patient <strong>must not be intubated before deep anaesthesia has been reached</strong>, and the lungs must be suctioned during general anaesthesia and before extubation [[K7 s. 1722]]. Pre/postoperative respiratory therapy consisting of bronchodilators, incentive spirometry, postural drainage and pathogen-specific antibiotics improves outcomes [[K7 s. 1722]].</p>

  <p><strong>Scoliosis and neuromuscular warnings:</strong> In idiopathic, congenital, neuromuscular or traumatic scoliosis, deformity of the rib cage reduces lung volumes and chest wall compliance; the increased PVR from chronic hypoxia leads to <strong>pulmonary hypertension and right ventricular hypertrophy</strong>; V/Q mismatch lowers PaO2, while an <strong>increased PaCO2 indicates severe disease</strong> [[K7 s. 1722–1723]]. Preoperative PFTs, ABG and ECG may be assessed; in corrective surgery the prone position, major blood loss and the risk of paraplegia complicate management [[K7 s. 1723]]. Spinal cord function is monitored by neurophysiological monitoring (<strong>SSEP and MEP</strong>) or by an <strong>intraoperative wake-up test</strong> to test lower limb strength; patients with severe respiratory disease may be left intubated postoperatively [[K7 s. 1723]]. <strong>In scoliosis due to muscular dystrophy</strong>, patients are prone to cardiac arrhythmias, malignant hyperthermia and the <strong>severe effects of suxamethonium (hyperkalaemia, myoglobinuria, persistent muscle contractures)</strong> [[K7 s. 1723]].</p>

  <p class="atlas-not"><strong>Atlas note:</strong> The book lists muscular dystrophy together with susceptibility to malignant hyperthermia; according to current opinion, the rhabdomyolysis and hyperkalaemic arrest seen with volatile agents or suxamethonium in Duchenne/Becker dystrophy are not true MH. Suxamethonium is still avoided in these patients.</p>

  <table class="tablo kl19d-tablo">
    <thead>
      <tr>
        <th>Special condition</th>
        <th>Main organ and airway pathology</th>
        <th>Perioperative priorities</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Trisomy 21 (Down syndrome)</td>
        <td>Short neck, large tongue, <strong>atlanto-occipital instability</strong>, subglottic stenosis, <code>40%</code> CHD (endocardial cushion/VSD), TEF [[K7 s. 1721]]</td>
        <td>Choose an ETT smaller than predicted for age, neck flexion is strictly avoided, air bubbles are cleared from the IV line because of a right-to-left shunt, postoperative stridor/apnoea is monitored [[K7 s. 1721–1722]]</td>
      </tr>
      <tr>
        <td>Cystic fibrosis</td>
        <td>Thick viscous secretions, bronchiectasis, ↑ RV/resistance, ↓ VC/flow, dehydration from malabsorption [[K7 s. 1722]]</td>
        <td>Inhalation induction may be prolonged; not intubated without deep anaesthesia, lungs suctioned during/before the procedure, chest physiotherapy and antibiotics given [[K7 s. 1722]]</td>
      </tr>
      <tr>
        <td>Scoliosis and muscular dystrophy</td>
        <td>↓ Lung volume/compliance, V/Q mismatch (↓ PaO2, ↑ PaCO2 in severe disease), chronic hypoxia → PHT/RVH [[K7 s. 1722–1723]]</td>
        <td>Preoperative PFTs, ABG and ECG. During prone surgery, anticipate bleeding and monitor spinal cord function with <strong>SSEP/MEP</strong> or a wake-up test because of the risk of paraplegia; in muscular dystrophy, suxamethonium and arrhythmia/MH risk [[K7 s. 1723]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19d_ozel', 'Anaesthetic principles in Down syndrome, cystic fibrosis and scoliosis', [
    'Trisomy 21 (Down): 40% CHD (endocardial cushion/VSD), subglottic stenosis (small ETT), atlanto-occipital instability (no neck flexion) and an air-free IV line in patients with a shunt.',
    'Cystic fibrosis: In severe disease inhalation induction is prolonged; no intubation without deep anaesthesia, and lung suctioning + physiotherapy are performed during/before anaesthesia.',
    'Scoliosis: Chronic hypoxia → PHT/RVH (↑ PaCO2 = severe disease); bleeding risk during prone surgery and spinal cord monitoring with SSEP/MEP or a wake-up test; in muscular dystrophy suxamethonium is strictly avoided.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19d-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">3 five-item T/F questions on prematurity/apnoea, CDH/TEF/abdominal wall defects/pylorus and acute upper airway–syndrome topics from K7 Chapter 42.</p>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19d-1"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19d-2"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19d-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl19d-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <p><strong>Scenario.</strong> A neonate weighing 3,200 g at birth, with an antenatally diagnosed left congenital diaphragmatic hernia (CDH), is found in the first hour after birth to have hypoxaemia, a scaphoid abdomen and bowel sounds in the left hemithorax. After stabilisation the neonate is taken to the operating theatre for surgical repair. During the repair the peak inspiratory pressure suddenly rises and compliance, blood pressure and SpO2 fall sharply.</p>
    <p><strong>Question.</strong> Explain the basic pathophysiological causes of CDH in this neonate, the preoperative ventilation strategies, the intraoperative anaesthetic/gas rules, and the most likely cause and emergency treatment of the sudden haemodynamic–respiratory collapse that developed during the repair.</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Pathophysiology (90% left Bochdalek):</strong> Fetal bowel herniates into the thorax through the left posterolateral foramen of Bochdalek (hypoxaemia + scaphoid abdomen + almost always bowel malrotation) [[K7 s. 1713]]. However, cardiopulmonary compromise (40–50% mortality) results not so much from the mass effect of the herniated organs as from bilateral <strong>pulmonary hypoplasia</strong> and the accompanying severe <strong>pulmonary hypertension</strong> [[K7 s. 1713]].</li>
    <li><strong>Preoperative stabilisation:</strong> Sedation, paralysis and pressure-limited moderate hyperventilation are applied; to reduce barotrauma, permissive hypercapnia (postductal PaCO2 &lt;65 mm Hg) and mild hypoxaemia (preductal SpO2 &gt;85%) may be accepted, and HFOV, inhaled NO and, if the neonate cannot be stabilised, venoarterial ECMO are used if necessary [[K7 s. 1713]].</li>
    <li><strong>Intraoperative anaesthesia and gas rules:</strong> The stomach should be emptied with an NG tube, high positive-pressure ventilation avoided, and intubation performed without a muscle relaxant after preoxygenation [[K7 s. 1713]]. <strong>N2O is contraindicated</strong> because it expands bowel gas and worsens hypoxia; PIP should be kept &lt;30 cm H2O and blood gases monitored from a preductal artery (if there is no UAC) [[K7 s. 1714]].</li>
    <li><strong>Cause of the sudden collapse and the postoperative rule:</strong> A sudden fall in compliance, blood pressure and SpO2 indicates a <strong>contralateral (usually right) pneumothorax</strong> and requires an urgent chest tube [[K7 s. 1714]]. After the bowel has been brought down into the abdomen, attempting to inflate the hypoplastic ipsilateral lung aggressively is harmful [[K7 s. 1714]].</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> In the oral examination, clearly emphasise the points "in CDH it is pulmonary hypoplasia + PHT, not the mass effect", "N2O ban + PIP &lt;30 cm H2O" and "sudden deterioration = contralateral pneumothorax → chest tube".</div>
  <div class="note plain"><b>Follow-up questions.</b> The examiner may instead ask about the ideal ETT tip position (distal to the fistula, proximal to the carina) in a neonate with tracheo-oesophageal fistula Type IIIB and where the precordial stethoscope should be placed (dependent left axilla).</div>
</section>

<section class="wrap blk ders-sec" id="kl19d-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>In premature infants (<code>&lt;37 wk</code>) fluctuating O2 is avoided for ROP (<code>PaO2 60–80 mm Hg</code>, PCA <code>&lt;44 wk</code> monitoring, leucocyte-reduced blood); at a PCA of <code>&lt;50 wk</code>, <code>12–24 h</code> of SpO2 monitoring is mandatory (<code>50–60 wk</code> <code>≥2 h</code> PACU; IV caffeine <code>10 mg/kg</code>) [[K7 s. 1710–1711]].</li>
    <li>Volvulus (25% mortality) is a surgical emergency requiring RSI/awake intubation and correction of acidosis; in CDH (<code>90%</code> left Bochdalek) N2O is forbidden, PIP is <code>&lt;30 cm H2O</code> and sudden collapse is a <strong>contralateral pneumothorax</strong>; in TEF Type IIIB (<code>90%</code>) the ETT is placed distal to the fistula/proximal to the carina and the stethoscope is placed in the left axilla [[K7 s. 1712–1716]].</li>
    <li>Because gastroschisis has no sac, heat/fluid loss is severe; if the intragastric/intravesical pressure is <code>&gt;20 cm H2O</code>, PIP <code>&gt;35 cm H2O</code> or EtCO2 <code>&gt;50 mm Hg</code>, a Silastic silo is chosen; pyloric stenosis is not a surgical emergency. Correct fluid and electrolyte deficits with NaCl and KCl and watch for hypoventilation due to postoperative CSF alkalosis [[K7 s. 1716–1717]].</li>
    <li>In epiglottitis laryngoscopy before induction is forbidden (sitting inhalation + tracheostomy preparation + ETT <code>0.5–1</code> size smaller); a lithium button battery is removed urgently; in post-tonsillectomy bleeding, if there is no obstruction, <strong>volume first</strong>, then NG + RSI; in myringotomy N2O is not a problem [[K7 s. 1718–1721]].</li>
    <li>In Down syndrome (<code>40%</code> CHD, small ETT) neck flexion is avoided during intubation (atlanto-occipital instability!); in cystic fibrosis intubation is performed under deep anaesthesia + suctioning; in scoliosis ↑ PaCO2 indicates severe disease, SSEP/MEP are monitored and in muscular dystrophy suxamethonium is avoided [[K7 s. 1721–1723]].</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="19d"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/19c">← Previous: Paediatric fluid therapy, regional anaesthesia, recovery and laryngospasm</a>
    <a href="#/dersler/klinik/20a">Next: Geriatric preoperative assessment, frailty and organ changes →</a>
  </nav>
</section>
`,
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl19d-1'] = soru(
    1,
    'Which of the following statements about oxygen management in premature neonates, post-anaesthetic apnoea, intestinal malrotation/volvulus and congenital diaphragmatic hernia are true?',
    'K7 Chapter 42 · Paediatric anaesthesia',
    [
      {
        t: 'In retinopathy of prematurity (ROP), current evidence suggests that fluctuating oxygen levels may be more harmful than sustained high oxygen tension.',
        d: true,
        n: 'True. Fluctuating O2 levels may be more harmful; in infants with PCA <44 weeks SpO2 should be monitored continuously and air/O2 mixed to target a normal PaO2 (60–80 mm Hg) [[K7 s. 1710–1711]].'
      },
      {
        t: 'Premature infants with a postconceptional age below 50 weeks are at risk of obstructive and central apnoea for up to 24 hours after general anaesthesia; this risk can be reduced with IV caffeine (10 mg/kg).',
        d: true,
        n: 'True. If early surgery is unavoidable at PCA <50 weeks, 12–24 hours of SpO2 monitoring is essential; IV caffeine (10 mg/kg) or aminophylline may reduce the risk of postoperative apnoea [[K7 s. 1711]].'
      },
      {
        t: 'To prevent transfusion-related CMV infection in immunosuppressed premature infants, only whole blood that has not been washed with fresh frozen plasma should be used.',
        d: false,
        n: 'False. To prevent post-transfusion CMV infection in immunosuppressed premature neonates, only leucocyte-reduced (leucodepleted) red cell concentrate should be used [[K7 s. 1711]].'
      },
      {
        t: 'Midgut volvulus is a true surgical emergency with a mortality of up to 25% in infancy, and because of bowel oedema delayed fascial closure with a second-look laparotomy may be required.',
        d: true,
        n: 'True. In malrotation/volvulus, because primary closure may cause abdominal compartment syndrome, delayed closure and a second-look laparotomy at 24–48 hours may be required [[K7 s. 1712]].'
      },
      {
        t: 'In congenital diaphragmatic hernia, nitrous oxide is routinely the first choice for inhalational maintenance because it facilitates expansion of gas in the bowel.',
        d: false,
        n: 'False. Nitrous oxide is contraindicated in CDH both because it worsens hypoxia and because it expands the volume of gas in the intrathoracic bowel [[K7 s. 1714]].'
      }
    ]
  );

  VERI.sorular['kl19d-2'] = soru(
    2,
    'Which of the following statements about congenital diaphragmatic hernia, tracheo-oesophageal fistula, abdominal wall defects and hypertrophic pyloric stenosis are true?',
    'K7 Chapter 42 · Paediatric anaesthesia',
    [
      {
        t: 'Hypertrophic pyloric stenosis is a surgical emergency equivalent to gastric perforation and should be operated on immediately with an infusion of Ringer\'s lactate, without waiting for electrolyte correction.',
        d: false,
        n: 'False. Pyloric stenosis is never a surgical emergency; surgery should be postponed until fluid–electrolyte disturbances and alkalosis have been corrected with sodium chloride with added KCl (not Ringer\'s lactate) [[K7 s. 1717]].'
      },
      {
        t: 'A sudden fall in lung compliance, blood pressure and oxygenation during surgery for congenital diaphragmatic hernia should suggest a contralateral pneumothorax.',
        d: true,
        n: 'True. A sudden fall in compliance, blood pressure and SpO2 is a sign of contralateral (usually right) pneumothorax and requires urgent chest tube placement [[K7 s. 1714]].'
      },
      {
        t: 'In the repair of Type IIIB, the most common type of TEF, the precordial stethoscope is placed in the right axilla to monitor main bronchus obstruction due to retraction with a left extrapleural approach.',
        d: false,
        n: 'False. Division of the fistula is performed through a right extrapleural thoracotomy in the left lateral position; therefore the precordial stethoscope is placed in the dependent (left) axilla to monitor the left main bronchus, which may become obstructed during retraction [[K7 s. 1715]].'
      },
      {
        t: 'Gastroschisis is located lateral to the umbilicus, has no protective hernia sac, and therefore hypothermia and dehydration are generally more severe than in omphalocele.',
        d: true,
        n: 'True. Omphalocele is at the base of the umbilicus with a sac and is frequently accompanied by other anomalies, whereas gastroschisis has no sac and the risks of heat/fluid loss and infection are greater [[K7 s. 1716]].'
      },
      {
        t: 'If, while closing an omphalocele or gastroschisis, the intragastric pressure rises above 20 cm H2O or the peak inspiratory pressure above 35 cm H2O, this indicates that single-stage primary closure can be completed safely.',
        d: false,
        n: 'False. An intragastric/intravesical pressure >20 cm H2O, PIP >35 cm H2O or EtCO2 >50 mm Hg are the recommended criteria for staged closure with a Silastic silo; primary closure may cause abdominal compartment syndrome [[K7 s. 1716]].'
      }
    ]
  );

  VERI.sorular['kl19d-3'] = soru(
    3,
    'Which of the following statements about acute upper airway emergencies, ENT procedures and trisomy 21, cystic fibrosis and scoliosis in children are true?',
    'K7 Chapter 42 · Paediatric anaesthesia',
    [
      {
        t: 'During myringotomy and tympanostomy tube placement, diffusion of nitrous oxide into the middle ear causes graft displacement and pressure rise of the same severity as in tympanoplasty.',
        d: false,
        n: 'False. Unlike in tympanoplasty, in myringotomy the anaesthetic exposure before the middle ear is vented is very short (a 10–15 min procedure), so N2O diffusion is not a problem [[K7 s. 1721]].'
      },
      {
        t: 'In acute epiglottitis, laryngoscopy should not be performed before induction of anaesthesia because it may trigger laryngospasm; in most cases induction is by inhalation in the sitting position.',
        d: true,
        n: 'True. In epiglottitis, preparations are made for possible tracheostomy, laryngoscopy is not performed in the awake patient, and an oral ETT 0.5–1 size smaller than normal is inserted after inhalational induction with the patient sitting upright [[K7 s. 1719]].'
      },
      {
        t: 'In patients with trisomy 21 (Down syndrome), neck flexion should be avoided during laryngoscopy to prevent atlanto-occipital dislocation due to congenital ligamentous laxity.',
        d: true,
        n: 'True. In Down syndrome neck flexion is dangerous because of atlanto-occipital instability; in addition, the ETT is usually smaller than predicted for age [[K7 s. 1721–1722]].'
      },
      {
        t: 'In children with scoliosis due to muscular dystrophy, suxamethonium is a safe rapid sequence induction option and is contraindicated only in idiopathic scoliosis.',
        d: false,
        n: 'False. Patients with scoliosis due to muscular dystrophy are prone to the severe effects of suxamethonium (hyperkalaemia, myoglobinuria, persistent contractures), arrhythmias and MH-like events, so suxamethonium is strictly avoided [[K7 s. 1723]].'
      },
      {
        t: 'In a child taken back to theatre for bleeding after tonsillectomy, if there is no active airway obstruction, intravascular volume should first be replaced, followed by NG aspiration and rapid sequence induction.',
        d: true,
        n: 'True. If airway obstruction is not present or imminent, volume is restored first, the swallowed blood is evacuated with an NG tube and RSI is performed [[K7 s. 1720]].'
      }
    ]
  );
})();
