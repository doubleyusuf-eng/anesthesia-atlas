VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl36b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['engel', 'Contraindications'],
    ['ozel', 'High-risk situations'],
    ['last', 'Toxicity (LAST)'],
    ['siklik', 'How often?'],
    ['igne', 'Needle choice'],
    ['doz', 'Drug and maximum dose'],
    ['stim', 'Nerve stimulator'],
    ['us', 'Ultrasound'],
    ['guvenlik', 'Safe practice'],
    ['derlenme', 'Recovery and discharge'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/36b'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 36 · Lesson 36b · Miller supplement',
    baslik: 'Safety of regional anaesthesia in children, contraindications, LAST, equipment/maximum doses and ultrasound principles',
    lede: `Regional blocks in children are mostly performed under general anaesthesia. ${K8(822)} General anaesthesia masks the early neurological symptoms. ${K8(818)} Safety is built on the right patient, the right needle, weight-based dosing, a test dose and monitoring during recovery. ${K8('818–823')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl36b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl36b-engel">
  <h2>Who should not receive a block?</h2>
  <p class="intro">There are many absolute contraindications to neuraxial block; for peripheral block the only absolute medical contraindication is true allergy to local anaesthetic. ${K8(817)}</p>
  ${sekil('engel', 'The same problem, two separate decisions: neuraxial and peripheral', `Schematic drawing. The decisions are based on the text of the book. ${K8(817)}`)}
  <div class="cols">
    <div class="card">
      <h3>Neuraxial block: absolute contraindications</h3>
      <ul>
        <li><b>Severe coagulation disorder:</b> congenital (haemophilia), acquired (disseminated intravascular coagulation) or treatment-related. ${K8(817)}</li>
        <li><b>Severe infection:</b> septicaemia, meningitis. ${K8(817)}</li>
        <li><b>Intracranial tumour</b> with raised intracranial pressure. ${K8(817)}</li>
        <li><b>True allergy to local anaesthetic;</b> very rare even with aminoesters. ${K8(817)}</li>
        <li><b>Certain chemotherapeutic agents</b> (e.g. cisplatin) can cause a subclinical neurological lesion that may deteriorate acutely with a block. ${K8(817)}</li>
        <li><b>Untreated hypovolaemia.</b> ${K8(817)}</li>
        <li><b>Skin or subcutaneous lesion at the entry site:</b> infection, angioma, dystrophy, tattoo; the cause does not matter. ${K8(817)}</li>
        <li><b>Parental refusal:</b> an absolute non-medical contraindication. ${K8(817)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Peripheral block: more flexible</h3>
      <ul>
        <li><b>Coagulopathy</b> is less dangerous. ${K8(817)} Avoid sites where pressure could not be applied if an artery were injured: infraclavicular brachial plexus and psoas compartment blocks. ${K8(817)}</li>
        <li><b>Septicaemia</b> is not an absolute contraindication if a clear benefit is expected. ${K8(817)}</li>
        <li><b>Skin infection at the entry site</b> is taken into account, especially if a catheter will be placed. ${K8(817)}</li>
        <li><b>Hypovolaemia</b> is preferably corrected; because the haemodynamic effect is very small, it does not preclude the block. ${K8(817)}</li>
      </ul>
    </div>
  </div>
  <p>Reversible contraindications are reassessed after treatment. ${K8(817)} A central block can be performed after hypovolaemia is corrected, after factor VIII is given to a child with haemophilia A, or after septicaemia is treated with effective antibiotics. ${K8(817)} The condition is that the benefit clearly outweighs the risk compared with other analgesic methods. ${K8(817)}</p>
  <p>In a child with a shunt device, some authors find caudal block acceptable under antibiotic prophylaxis. ${K8(817)} A single-centre study showed that caudal block can be performed safely in children with ventriculoperitoneal shunts. ${K8(817)} Contraindications in adults and timing of anticoagulant therapy are covered in the <a href="#/dersler/klinik/22b">neuraxial block lesson</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl36b-ozel">
  <h2>Compartment syndrome, sickle cell disease and spinal disorders</h2>
  <p class="intro">Leaving a child in pain for fear of compartment syndrome is acceptable neither medically nor ethically; the solution is not to withhold analgesia but to monitor the limb. ${K8(817)}</p>
  ${sekil('kompartman', 'How is intracompartmental pressure measured?', `Schematic section; the book gives no pressure threshold. ${K8(817)}`)}
  <p>Fractures are very common in children; compartment syndrome is very rare. ${K8(817)} Severe pain is present whether or not the syndrome progresses. ${K8(817)} Unbearable pain, however, is a <b>late</b> sign, not an early one. ${K8(817)} Adequate analgesia, including continuous epidural analgesia, does not hinder early diagnosis; the UK National Paediatric Epidural Audit confirmed this. ${K8(817)} The European Society of Regional Anaesthesia and ASRA have published joint guidance on this. ${K8(817)}</p>
  <div class="cols">
    <div class="card">
      <h3>In every child at risk</h3>
      <ul>
        <li>Set up adequate monitoring; the book says this is often not done even in university hospitals. ${K8(817)}</li>
        <li>Avoid a closed cast. ${K8(817)}</li>
        <li>Assess distal perfusion and tissue oxygenation clinically and often. ${K8(817)}</li>
        <li>Monitor intracompartmental pressure non-invasively; it is not 100% reliable. ${K8(817)}</li>
        <li>The book also lists closed reduction of a supracondylar humeral fracture. ${K8(817)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>If the risk is high: invasive measurement</h3>
      <ul>
        <li>Displaced humeral fracture. ${K8(817)}</li>
        <li>Intramedullary nail in the tibia or radius. ${K8(817)}</li>
        <li>Hypervolaemic patient. ${K8(817)}</li>
        <li>Measurement is made close to the fracture. ${K8(817)} A venous cannula, an intravenous line and a pressure gauge of the type used to measure central venous pressure are all that is needed. The method is simple and inexpensive. ${K8(817)}</li>
      </ul>
    </div>
  </div>
  <div class="note plain"><b>Atlas note.</b> The book lists immobilisation of the elbow at an angle greater than 90 degrees among the precautions but does not say how the angle is measured. ${K8(817)} If the elbow is <em>flexed</em> beyond 90 degrees, forearm compartment pressure rises; this is a position to avoid.</div>

  <h3>Sickle cell disease</h3>
  <p>In these children, desaturation can lead to haemolysis. ${K8(817)} If haemoconcentration, shock or a tourniquet slows local blood flow, widespread microthromboses cause recurrent attacks of severe pain. ${K8(817)} Neuraxial block in particular is avoided if there is a risk of hypoxaemia or haemodynamic deterioration (respiratory disease, surgery with heavy bleeding, tourniquet). ${K8(817)} On the other hand, regional anaesthesia has been shown to improve symptoms and reduce pain in these patients. ${K8(817)} General management of the disease is in <a href="#/dersler/klinik/25c">25c</a>.</p>

  <h3>Spine and nervous system</h3>
  ${sekil('sirt', 'Look at the back: clues to a tethered cord', `Schematic drawing. ${K8(817)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Condition</th><th>Neuraxial block</th></tr></thead>
    <tbody>
      <tr><td>Hemivertebra, spina bifida occulta, Scheuermann disease (minor or limited malformation)</td><td>Not a contraindication ${K8(817)}</td></tr>
      <tr><td>Widespread vertebral malformation, spinal fusion, myelomeningocele, open spina bifida, advanced spondylolisthesis</td><td>Relative contraindication ${K8(817)}</td></tr>
      <tr><td>Tethered cord</td><td>Not a contraindication according to some authors; an alternative to epidural analgesia may be preferred ${K8(817)}</td></tr>
      <tr><td>Cerebral palsy, kyphoscoliosis and many syndromes</td><td>Technical challenge rather than a contraindication ${K8(817)}</td></tr>
      <tr><td>Controlled epilepsy</td><td>Not a contraindication ${K8(817)}</td></tr>
      <tr><td>Pre-existing central nervous system disorder, degenerative axonal disease</td><td>Regarded as at least a relative contraindication; there are no data showing that the block worsens the disease ${K8(817)}</td></tr>
    </tbody>
  </table></div>
  <p>According to K8, a tethered cord is not rare and is often misdiagnosed. ${K8(817)} Pelvic nerve signs such as mild sphincter disturbance or perineal dysaesthesia should also raise suspicion. ${K8(817)} Ultrasound helps in the diagnosis. ${K8(817)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36b-last">
  <h2>From local damage to systemic toxicity</h2>
  <p class="intro">In a child under general anaesthesia, the first sign of local anaesthetic systemic toxicity (LAST) may not be tinnitus but a conduction disturbance on the monitor. ${K8(818)}</p>
  ${sekil('last', 'What ECG changes occur as LAST progresses?', `The waveforms are schematic. ${K8(818)}`)}
  <p>Complications may be local, regional or systemic. ${K8(818)} Cardiac or neurological systemic toxicity arises mostly from accidental intravascular injection and, more rarely, from overdose. ${K8(818)} Blockade of sodium and potassium channels leads to cardiac failure. ${K8(818)} General anaesthesia masks the early neurological symptoms such as tinnitus, weakness and a metallic taste in the mouth. ${K8(818)} The mechanism is detailed in the <a href="#/dersler/farmakoloji/11a">local anaesthetic lesson</a>.</p>
  <div class="cols">
    <div class="card">
      <h3>Why is the child different?</h3>
      <ul>
        <li>Cardiovascular signs do not precede the neurological symptoms; they are <b>simultaneous</b> with cerebral toxicity. ${K8(818)}</li>
        <li>A high heart rate may increase the risk of cardiotoxicity. ${K8(818)}</li>
        <li>Alpha-1 acid glycoprotein (AGP), which binds the drug, is low at birth and tends to reach adult levels at 10 months. ${K8(818)} If AGP is low, free drug increases. ${K8(818)}</li>
        <li>In continuous administration, the dose is systematically reduced if the child is very young or the duration exceeds 48 hours. ${K8(818)}</li>
        <li>Bupivacaine causes cardiotoxicity and neurotoxicity at a lower plasma concentration than ropivacaine. ${K8(818)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Local complications</h3>
      <ul>
        <li>Damage to nerves and surrounding structures due to incorrect needle placement. ${K8(818)}</li>
        <li>Implanted epithelial cells may form a compressive tumour, particularly in the spinal canal. ${K8(818)}</li>
        <li>Neurotoxic solution: syringe mix-up, adrenaline near an end artery. ${K8(818)}</li>
        <li>Leakage at the entry site (fairly rare): partial block failure and bacterial contamination, particularly with catheter techniques. ${K8(818)} Tunnelling and a slightly tight dressing can reduce leakage. ${K8(818)}</li>
      </ul>
      <p>With suitable equipment, a suitable dressing and precautions against bacterial contamination, these problems are easily prevented. ${K8(818)}</p>
    </div>
  </div>
  <p>The drug is also toxic locally. ${K8(818)} In children there is little or no myelin protecting the nerve roots; in animals, the sensitivity of the nerve fibre is inversely related to age. ${K8(818)} Perineural injection is mostly made around muscle. ${K8(818)} In animal studies, muscle damage is mainly in the mitochondria. ${K8(818)} Continuous perineural bupivacaine caused markedly more muscle, mitochondrial and ultrastructural damage in young rats than in adult rats. ${K8(818)} These findings support using lower doses in young patients. ${K8(818)}</p>

  <h3>Treatment of LAST</h3>
  <div class="note plain"><b>Atlas note.</b> The adrenaline and lipid doses given below from K8 differ from the ASRA 2020 checklist. ${K8(818)} ASRA recommends, if adrenaline is needed, an initial dose of <b>&lt;1 µg/kg</b> and, for early 20% lipid therapy under 70 kg, a bolus of about 1.5 mL/kg over 2–3 minutes followed by an infusion of about 0.25 mL/kg/min (maximum total 12 mL/kg).</div>
  ${sekil('tedavi', 'Resuscitation doses in K8', `For comparison with the book. Values are multiplied by weight (µg/kg, J/kg or mL/kg). ${K8(818)}`)}
  <ul>
    <li>For life-threatening systemic complications, K8 recommends immediate resuscitation as in adults, oxygenation and, when needed, chest compressions. ${K8(818)}</li>
    <li>The specific treatment in the book is rapidly given <b>20% lipid emulsion</b> (2–5 mL/kg IV bolus, repeated if cardiac function does not return, up to a total of 10 mL/kg). ${K8(818)}</li>
    <li>In K8, adrenaline treatment begins with small, incremental boluses at a dose of <b>1–2 µg/kg</b>. ${K8(818)} In ropivacaine toxicity, rapid improvement is expected with small doses. ${K8(818)}</li>
    <li>If ventricular fibrillation (VF) persists, K8 gives the defibrillation energy as <b>2–4 J/kg</b>. ${K8(818)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36b-siklik">
  <h2>How frequent are complications?</h2>
  <p class="intro">The types of complication are the same as in adults and are uncommon; the two main risk factors are <b>young age</b> and <b>central block</b>. ${K8('818–819')}</p>
  ${sekil('oran', 'Event rates in large paediatric registries', `Logarithmic axis; the definitions and denominators of the studies differ, so the bars are read side by side but not divided by one another. ${K8('818–819')}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Source</th><th>What was found?</th></tr></thead>
    <tbody>
      <tr><td><b>First data analysis by the ASA</b><br>238 paediatric cases (10% of the data)</td><td>Only 7 had received regional anaesthesia. ${K8(818)} Because blocks were rarely performed in those years, the low number cannot be interpreted. ${K8(818)}</td></tr>
      <tr><td><b>French-speaking paediatric anaesthetists, 1996</b><br>85,412 procedures, 24,409 with regional anaesthesia</td><td>23 complications, all with neuraxial block; no sequelae, deaths or legal consequences. ${K8(818)}</td></tr>
      <tr><td><b>Australian incident monitoring, 2000</b><br>2000 reports, 160 paediatric blocks</td><td>83 epidural, 42 spinal, 14 brachial plexus, 4 Bier, 3 ophthalmic, 14 infiltration. ${K8(818)} The leading cause was circulatory problems. ${K8(818)} 24 drug errors: 10 wrong drug, 14 inappropriate use. ${K8(818)}</td></tr>
      <tr><td><b>UK paediatric epidural audit, 2007</b><br>10,633 epidurals, 96 events</td><td>56 events (0.53%) related to placement or maintenance, most of them mild; the only permanent damage was cauda equina syndrome due to a pump programming error. ${K8(818)} Most of the 40 events (0.38%) linked to the infusion technique were pressure sores. ${K8(818)}</td></tr>
      <tr><td><b>French 1-year prospective study</b><br>31,132 blocks</td><td>41 events in 40 patients, no sequelae. ${K8(819)} The rate reported by the book is 0.12%. ${K8(819)} 6 times lower in peripheral block than in central block. ${K8(819)} 0.4% in the first 6 months, then 0.1%. ${K8(819)} 87% of the 15 cardiotoxicity cases occurred with central block. ${K8(819)} A catheter does not appear to increase the risk. ${K8(819)}</td></tr>
      <tr><td><b>PRAN</b><br>More than 20 centres, 100,000 blocks</td><td>Systemic toxicity 0.76/10,000, mostly in infants. ${K8(819)} Transient neurological deficits occurred at a rate of 2.4/10,000, with no difference between peripheral and neuraxial blocks. ${K8(819)} No permanent deficits. ${K8(819)}</td></tr>
    </tbody>
  </table></div>
  <p>In the UK audit, the event rate in neonates was markedly higher: 13 drug errors and 1 case of local anaesthetic toxicity; the cause was not catheter placement. ${K8(819)} 85% of the 28 infection events were minor skin infections, and caudal catheters did not increase infection. ${K8(819)} 6 children older than 8 years developed a mild headache after dural puncture. ${K8(819)} In four children who developed compartment syndrome, the epidural did not mask it. ${K8(819)}</p>
  <p>A study of 47 hospitals in France, November 2005–October 2006, showed a clear shift from neuraxial block to peripheral and catheter-based block. ${K8(819)}</p>
  <p>Overall, adverse events occur in about 0.5%; most are minor, but some are serious. ${K8(819)} Most are preventable: drug errors during the procedure, pressure sores afterwards. ${K8(819)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36b-igne">
  <h2>Choice of block and needle</h2>
  <p class="intro">First a block covering all the painful areas is chosen, then a needle of suitable length and tip. ${K8(819)}</p>
  <p>The sensory block must cover the surgical field, the skin or bone graft donor site, and the tourniquet and drain sites. ${K8(819)} Then the risks brought by the technique, the patient's medical condition and the position are weighed. ${K8(819)}</p>
  ${sekil('igne', 'Why should the tip-to-hole distance be short?', `Section not to scale. ${K8(819)}`)}
  <p>For a spinal needle, what matters most is the distance between the tip and the distal hole. ${K8(819)} If the hole does not fully pass the dura, the drug leaks out. ${K8(819)} A pencil-point needle is not superior in infants and small children; there is concern that subdural spread may reduce success. ${K8(819)} Post-dural puncture headache is less common in children and may not be affected by tip design. ${K8(819)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Block</th><th>Recommended device</th><th>Alternative</th></tr></thead>
    <tbody>
      <tr><td>Intradermal administration, metacarpal block</td><td>Intradermal needle, 25 G ${K8(820)}</td><td>None</td></tr>
      <tr><td>Subcutaneous infiltration, field block</td><td>Standard intramuscular needle, 21–23 G ${K8(820)}</td><td>Intradermal needle, 25 G</td></tr>
      <tr><td>Compartment blocks (thoracic, paravertebral, rectus sheath, ilioinguinal–iliohypogastric, pudendal, penile)</td><td>Short (25–50 mm), short-bevel (45–55°) needle ${K8(820)}</td><td>Epidural needle (intercostal block); neonatal spinal needle</td></tr>
      <tr><td>Peripheral nerve and plexus blocks</td><td>Insulated, 21–23 G, short bevel; length appropriate, compatible with the stimulator (0.5–1 mA). ${K8(820)} A dedicated catheter for continuous techniques ${K8(820)}</td><td>Pencil-point needle with sheath; needle without sheath <b>with ultrasound only</b>; an epidural catheter for continuous techniques</td></tr>
      <tr><td>Spinal</td><td>24–25 G, 30, 50 or 100 mm, Quincke bevel, with stylet ${K8(820)}</td><td>Neonatal lumbar puncture needle (22 G, 30–50 mm); Whitacre</td></tr>
      <tr><td>Caudal</td><td>With stylet, short (25–30 mm), short bevel (45°) ${K8(820)}</td><td>IV cannula 18–22 G (especially if an epidural catheter will be placed); paediatric epidural, sometimes a spinal needle</td></tr>
      <tr><td>Epidural</td><td>Tuohy 22, 20, 19/18 G; loss of resistance (LOR) syringe and epidural catheter ${K8(820)}</td><td>Crawford of suitable length, Whitacre, Sprotte; LOR-compatible syringe and epidural catheter</td></tr>
    </tbody>
  </table></div>
  <ul>
    <li><b>Epidural</b> (sacral, lumbar, thoracic) is described in the text with a 17–21 G, 50–90 mm Tuohy. ${K8(819)} A short 25 mm, 21 G Tuohy is more suitable for neonates and infants, but is hard to find. ${K8(819)}</li>
    <li><b>Caudal block</b> is no longer performed "with any needle": a short-bevel (Crawford) needle with the lumen closed by a stylet, or an IV cannula with an introducer, is needed. ${K8(819)}</li>
    <li>For <b>spinal anaesthesia in preterm infants</b>, a neonatal lumbar puncture needle (22 G) or, preferably, a thinner spinal needle shorter than 50 mm is used. ${K8(819)}</li>
    <li>According to the book, it remains unproven whether ultrasound guidance improves the accuracy of epidural catheter placement and reduces complications in neonates and infants. ${K8(819)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36b-doz">
  <h2>Drug and maximum dose</h2>
  <p class="intro">In children, a block is mostly for analgesia, not anaesthesia; the drug is chosen according to the site and severity of surgery, the expected duration of intense pain and the discharge plan. ${K8(819)}</p>
  <p><b>The upper limits in Table 76.7 are not target doses.</b> ${K8(820)} The dose is reduced in very young children and in continuous administration beyond 48 hours. ${K8(818)}</p>
  ${sekil('doz', 'Maximum dose and volume by weight', `For conduction blocks; Bier block and spinal anaesthesia are excluded. Volume = mg ÷ (mg/mL), the display is rounded down. ${K8(820)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Drug</th><th>Usual concentration (%)</th><th>Maximum, plain (mg/kg)</th><th>Maximum, with adrenaline (mg/kg)</th></tr></thead>
    <tbody>
      <tr><td>Procaine ${K8(820)}</td><td>1–2</td><td>7</td><td>10</td></tr>
      <tr><td>Chloroprocaine ${K8(820)}</td><td>2–3</td><td>7</td><td>10</td></tr>
      <tr><td>Lidocaine ${K8(820)}</td><td>0.25–2</td><td>5 (400 mg)</td><td>10 (700 mg)</td></tr>
      <tr><td>Mepivacaine ${K8(820)}</td><td>0.25–2</td><td>5–7 (400 mg)</td><td>Not suitable</td></tr>
      <tr><td>Bupivacaine ${K8(820)}</td><td>0.125–0.5</td><td>2 (150 mg)</td><td>3 (200 mg)</td></tr>
      <tr><td>Levobupivacaine ${K8(820)}</td><td>0.125–0.5</td><td>3 (200 mg)</td><td>4 (250 mg)</td></tr>
      <tr><td>Ropivacaine ${K8(820)}</td><td>0.1–1 (see note)</td><td>3 (300 mg)</td><td>Not suitable, not recommended</td></tr>
    </tbody>
  </table></div>
  <p>The figure in brackets is the upper limit independent of weight. ${K8(820)}</p>
  <div class="note plain"><b>Atlas note.</b> In K8 the ropivacaine range is printed as 0.1–10% and the plasma levels of the Duflo study are printed in mg/mL. ${K8('820–821')} Because of possible printing errors, 0.1–1% is used in the table and the calculation, and µg/mL in the study results.</div>
  <div class="cols">
    <div class="card">
      <h3>Which drug?</h3>
      <ul>
        <li><b>Day case:</b> lidocaine, chloroprocaine, mepivacaine. ${K8(819)}</li>
        <li><b>Inpatient:</b> ropivacaine, levobupivacaine, bupivacaine. ${K8(819)}</li>
        <li><b>Continuous infusion:</b> the L-enantiomers, which have less cardiotoxicity, are recommended. ${K8(819)}</li>
        <li>Ropivacaine is suitable for differential block; its myotoxicity is more limited than that of bupivacaine. ${K8('819–820')}</li>
      </ul>
    </div>
    <div class="card">
      <h3>How long will the pain last?</h3>
      <p>The block must last until the pain is controlled with minor analgesics. ${K8(819)} There are three options. ${K8(819)}</p>
      <ul>
        <li>A single injection of a short- or long-acting drug. ${K8(819)}</li>
        <li>An adjuvant to the single injection. ${K8('819–820')} Clonidine or ketamine improves quality and duration, does not prevent early discharge, and often makes a catheter unnecessary. ${K8('819–820')}</li>
        <li>Repeated doses or continuous infusion through a catheter. ${K8(819)}</li>
      </ul>
    </div>
  </div>
  <h3>Why does ropivacaine seem safer?</h3>
  <p>After extravascular administration, ropivacaine reaches its peak plasma concentration later than bupivacaine, sometimes after more than 2 hours; this delay generally lowers the peak. ${K8(820)} In small children, free and total ropivacaine levels may be higher. ${K8(820)} Plasma levels of ropivacaine and its main metabolite (2,6-pipecoloxylidide) are not affected by the duration of the infusion. ${K8(820)} The level of bupivacaine, by contrast, rises in proportion to the duration and its clearance falls. ${K8(820)}</p>
  <p>Ropivacaine appears more predictable and safer than bupivacaine in a 48–72 hour infusion. ${K8(820)} Its clearance increases with age and stays constant throughout the infusion. ${K8(820)} <b>In an infant under 3 months, epidural ropivacaine infusion should not exceed 36 hours.</b> ${K8(820)}</p>
  <h3>Continuous peripheral block</h3>
  <p>Epidural analgesia used to be the only option for prolonged pain. ${K8(820)} In selected children, a peripheral nerve catheter is also effective; it is associated with low morbidity and few restrictions and allows early discharge and treatment at home. ${K8(820)}</p>
  <ul>
    <li><b>Setting:</b> 0.1–0.2% levobupivacaine or ropivacaine, continuous at 2–5 mL/h or 2–5 mL as needed. ${K8(820)}</li>
    <li>The <b>patient-controlled administration</b> can give the same analgesia with less drug. ${K8('820–821')} Duflo and colleagues compared a continuous infusion of 0.2% ropivacaine at 0.1 mL/kg/h with 0.02 mL/kg/h plus a 0.1 mL/kg bolus on demand at 30-minute intervals in patients with a fascia iliaca compartment block or sciatic catheter. ${K8(821)}</li>
    <li>In the patient-controlled group, hourly consumption and plasma level were lower: 0.31 versus 0.86 at 24 hours and 0.31 versus 0.52 µg/mL at 48 hours. ${K8(821)}</li>
    <li>In continuous psoas compartment block, 0.2% ropivacaine was given at 0.2 mg/kg/h; the median level did not exceed 0.59 µg/mL and was lower than with epidural infusion. ${K8(821)}</li>
    <li>Bupivacaine levels in adolescents with catheters suggest that home infusion is also safe. ${K8(821)} Even so, pharmacokinetic data on perineural infusion in children are scarce; safety rests on keeping plasma levels low with low-concentration solutions. ${K8(820)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36b-stim">
  <h2>Finding the nerve: from surface landmark to stimulator</h2>
  <p class="intro">An anaesthetised child cannot report paraesthesia; a response persisting at low current may suggest that the needle is too close to the nerve. ${K8(821)} If the muscle response <b>persists below 0.5 mA, the needle is withdrawn</b>. ${K8(821)}</p>
  ${sekil('stim', 'Reduce the current: is the muscle still twitching?', `The distance and stimulus pattern are schematic. The “Distant” view shows the position before the first muscle response. ${K8(821)}`)}
  <div class="cols">
    <div class="card">
      <h3>Stimulator setting</h3>
      <ul>
        <li>The positive electrode is attached away from the nerve. ${K8(821)}</li>
        <li>Electrical pulses of 50–100 µs duration, 1–5 Hz. ${K8(821)}</li>
        <li>Start at 2–2.5 mA and advance until the expected movement appears. ${K8(821)}</li>
        <li>If the response persists at 0.5–0.8 mA, the tip is about 1 mm from the nerve or inside the perineural sheath; the position is suitable. ${K8(821)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Evidence for the threshold</h3>
      <ul>
        <li>In adults ≤0.5 mA is regarded as the adequacy criterion; in children it is not. ${K8(821)}</li>
        <li>Gurnaney and colleagues: success was similar at low (&lt;0.5 mA) and high (0.5–1.0 mA) thresholds. ${K8(821)} Chasing a low threshold is not appropriate because it may increase the risk of intraneural injection. ${K8(821)}</li>
        <li>Loss of the response when the current falls below 0.5 mA at 0.1 ms stimulation suggests no contact, but does not exclude an intraneural position. ${K8(821)}</li>
        <li>Bigeleisen (adult, supraclavicular): the intraneural threshold was above 0.2 mA and below 0.5 mA in 54%, and above 0.5 mA in 10%. ${K8(821)} A response below 0.2 mA at 0.1 ms stimulation may suggest an intrafascicular position; avoid it. ${K8(821)}</li>
      </ul>
    </div>
  </div>
  <p>Despite the rise of ultrasound, the book regards electrical stimulation as the gold standard for finding a nerve; for plexus and trunk blocks, it recommends looking for muscle twitching with it. ${K8(821)} Peripheral nerves in children are more superficial than in adults. ${K8(821)} Nerve mapping through the skin shows the entry site in advance, reduces the number of attempts and possible damage, and may increase success. ${K8('821–822')} The principle of the device is in <a href="#/dersler/klinik/23a">23a</a>.</p>
  <h3>Blocks performed without a device</h3>
  <p>A manual approach can also be used in an anaesthetised or sedated child. ${K8(821)} It has three conditions: the anatomy and surface landmarks for age must be known, the space into which the drug will spread must be defined, and adjacent vessels, nerves and organs must be protected. ${K8(821)}</p>
  <ul>
    <li><b>Epidural:</b> loss of resistance makes placement easier. ${K8(821)}</li>
    <li><b>Spinal:</b> a slight loss of resistance as the dura is crossed, then CSF appears. ${K8(821)}</li>
    <li><b>Caudal:</b> resistance rises at the sacrococcygeal membrane and is lost immediately after. ${K8(821)}</li>
    <li><b>Limb blocks</b> are mostly performed with a stimulator or ultrasound; trunk blocks benefit greatly from ultrasound. ${K8(821)}</li>
    <li>For <b>pudendal</b> block, surface landmarks can be used and nerve stimulation or ultrasound helps guide the needle closer to the nerve; ultrasound may be useful for superficial trigeminal branch blocks. ${K8(821)}</li>
  </ul>
  <p><b>What should be abandoned:</b> seeking paraesthesia, the transarterial approach to axillary block, and the "swoosh" test, listening with a stethoscope during caudal injection. ${K8(821)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36b-us">
  <h2>Benefits of ultrasound in children</h2>
  <p class="intro">Ultrasound shows both the nerve or space and the spread of the drug; in small children, because ossification is slight, the inside of the spine can also be seen. ${K8(822)}</p>
  ${sekil('us', 'What does the posterior dura do during caudal injection?', `Schematic ultrasound section. ${K8(822)}`)}
  <p>Forward displacement of the posterior dura while saline or local anaesthetic is injected is an indicator of success. ${K8(822)} The image also shows the relation of the sacral hiatus to the dural sac and occult spinal dysraphism; ultrasound has been reported to be superior to the swoosh test. ${K8(822)} The basics of paediatric caudal block are in <a href="#/dersler/klinik/19c">19c</a> and the adult approach in <a href="#/dersler/klinik/22d">22d</a>.</p>
  <div class="cols">
    <div class="card">
      <h3>Probe and needle</h3>
      <ul>
        <li>A 25 mm linear probe; 38 mm in a larger child. ${K8(822)} The book describes an undistorted, square image with these probes. ${K8(822)}</li>
        <li>8–13 MHz: high resolution for superficial structures of the upper limb (axillary), adequate depth in the lower limb (popliteal). ${K8(822)} A higher frequency sharpens the superficial image. ${K8(822)}</li>
        <li>Peripheral block needles can also be used with ultrasound. ${K8(822)} The visibility of the needle is determined by its diameter and, even more, by the insertion angle. ${K8(822)}</li>
        <li>A facet-tip needle allows precise placement with little pain; it is valuable in a block without sedation. ${K8(822)}</li>
        <li>The probe and procedural field are prepared using sterile technique. ${K8(822)} A sterile probe cover is used in both single-injection and continuous techniques. ${K8(822)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Benefit</h3>
      <ul>
        <li>Faster sensory and motor onset, longer sensory block, better quality, less drug. ${K8(822)}</li>
        <li>Cochrane review: more accurate procedure, lower dose in small children, fewer needle punctures, better understanding of anatomy. ${K8(822)}</li>
        <li>Blocks made easier: axillary, femoral, fascia iliaca, caudal, ilioinguinal, paraumbilical. ${K8(822)} Ultrasound allows these to be learned safely and easily. ${K8(822)}</li>
        <li>In central blocks the spinous process, ligamentum flavum, dura, conus medullaris and CSF are identified; the distance of the epidural space from the skin can be estimated. ${K8(822)} Fewer needle punctures increase the efficacy and safety of the central block. ${K8(822)}</li>
      </ul>
    </div>
  </div>
  <p><b>Limits:</b> Most peripheral nerves can be imaged. ${K8(822)} The nerve is not fixed; it moves with position, probe pressure, the needle and the injection. ${K8(822)} In a growing child, ossification quickly degrades the image. ${K8(822)} Beginners often fail to distinguish between adjacent isoechoic structures. ${K8(822)} Using the stimulator together with ultrasound in training may reduce the trainer's anxiety and increase the trainee's confidence. ${K8(822)} The suitability of ultrasound by technique is in <a href="#/dersler/klinik/36a">36a</a> and the relation between frequency and resolution in <a href="#/dersler/fizik/23">Physics 23</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl36b-guvenlik">
  <h2>Before the block and at the moment of injection</h2>
  <p class="intro">A block is an anaesthetic procedure; it is not performed without full monitoring, anaesthetic and resuscitation equipment, emergency drugs and a trained assistant. ${K8(822)}</p>
  ${sekil('test', 'Test dose: watch the ECG for 30–60 seconds', `The time ring is sped up 3-fold. The ECG and the timing of the changes are schematic. The test dose volume is calculated at 0.1 mL/kg and is capped at 3 mL. ${K8(823)}`)}
  <p>The <b>test dose</b> is 0.1 mL/kg, maximum 3 mL; it contains 0.5–1 µg/kg of adrenaline. ${K8(823)} ST elevation or a larger T wave, followed by a rise in blood pressure sometimes with tachycardia, suggests intravascular injection: stop the procedure. ${K8(823)} If adrenaline is contraindicated, use 0.05–0.1 µg/kg of isoprenaline. ${K8(823)}</p>
  <div class="cols">
    <div class="card">
      <h3>Before injection</h3>
      <ul>
        <li>Ensure intravenous access is patent. ${K8(822)}</li>
        <li>Even if general anaesthesia is not given, monitor ECG, blood pressure, temperature, respiratory rate and SpO₂. ${K8(822)}</li>
        <li>K8 stresses marking the block site and obtaining consent for children under 10, and obtaining the patient's assent in older children. ${K8(822)}</li>
        <li>Record the vital signs, the technique and the doses given in detail on the anaesthetic chart. ${K8(822)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Where is the block performed, and is the child awake?</h3>
      <ul>
        <li>Most blocks are performed in the operating theatre unless the child is old enough to agree to a block in the preoperative preparation area. ${K8(822)}</li>
        <li>In adults a block is generally not performed under general anaesthesia. ${K8(822)} Some children can also receive a block while awake and may even request it. ${K8(822)}</li>
        <li>Most children need to be unconscious for the block. ${K8(822)} Unless contraindicated, a block under light general anaesthesia is widely accepted; large databases show that it is safe. ${K8(822)}</li>
      </ul>
    </div>
  </div>
  <h3>Has the block taken?</h3>
  <p>Test the quality and spread of the block before incision; this is difficult even in a conscious child. ${K8(823)}</p>
  <ul>
    <li><b>Gentle pinch:</b> the most reliable sensory test, especially under light anaesthesia. ${K8(823)}</li>
    <li><b>Ice in a bag:</b> works under light sedation; it is hard to obtain a response under general anaesthesia. ${K8(823)}</li>
    <li><b>Electrical stimulation:</b> found suitable in healthy volunteers; there are few data in children. ${K8(823)}</li>
    <li><b>Do not use:</b> skin temperature is not suitable; looking for 0.2 mm reflex pupillary dilatation is not useful in the clinic. ${K8(823)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36b-derlenme">
  <h2>Recovery, discharge and home catheter use</h2>
  <p class="intro">A child with a block goes to the recovery room (PACU) even without sedation; the plasma peak may come after surgery. ${K8(823)}</p>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Situation</th><th>Monitoring and discharge criteria</th></tr></thead><tbody>
    <tr><th scope="row">Continuous or patient-controlled epidural analgesia</th><td>The child remains in hospital for adequate monitoring. Selected exceptions are listed below. ${K8(823)}</td></tr>
    <tr><th scope="row">Neuraxial morphine or hydromorphone</th><td>Monitor in hospital overnight. ${K8(823)}</td></tr>
    <tr><th scope="row">Ropivacaine or levobupivacaine in an infant undergoing a short procedure</th><td>As peak plasma concentrations may be delayed, monitoring in the PACU for up to 2 hours after the block is recommended. ${K8(823)}</td></tr>
    <tr><th scope="row">No motor block</th><td>If the other criteria are met, the child can usually leave the PACU within 30 minutes. ${K8(823)}</td></tr>
    <tr><th scope="row">Motor block, child calm with family present</th><td>At least partial motor recovery is required. ${K8(823)}</td></tr>
    <tr><th scope="row">Motor block, child restless</th><td>Wait for full motor recovery. ${K8(823)}</td></tr>
  </tbody></table></div>
  ${sekil('taburcu', 'How does motor block affect PACU discharge after a single injection?', `After a single injection, the paediatric Aldrete score or the institution's recovery criteria apply for discharge. ${K8(823)}`)}
  <p>Qualified help and close monitoring speed up emergency response. ${K8(823)} After a short procedure, when external stimulation is suddenly removed, hidden circulatory and respiratory problems appear. ${K8(823)} In infants, the plasma peak of ropivacaine and, to a lesser extent, levobupivacaine may be delayed (up to 2 hours). ${K8(823)} After a short operation, the infant may have left the operating theatre before this peak. ${K8(823)} In these infants, <b>monitoring in the PACU for up to 2 hours after the block</b> is recommended. ${K8(823)}</p>
  <div class="cols">
    <div class="card">
      <h3>Check repeatedly in the PACU</h3>
      <ul>
        <li>Breathing, circulation and the block area; does the distribution match the target nerve? ${K8(823)}</li>
        <li>Avoid motor block as far as possible. ${K8(823)}</li>
        <li>Check pressure points and position regularly. ${K8(823)}</li>
        <li>Monitor limb circulation and the quality of analgesia; keep compartment syndrome in mind. ${K8(823)}</li>
        <li>After neuraxial block, urinary retention may cause concern, but many institutions do not require voiding for discharge. ${K8(823)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Leaving the PACU after a single injection</h3>
      <ul>
        <li>Except for neuraxial opioids, most additives do not prevent early discharge. ${K8(823)}</li>
        <li>A protective dressing or cast can protect the numb limb. ${K8(823)}</li>
        <li>Persisting sensory block is not a barrier if the home environment is adequate. ${K8(823)}</li>
        <li>Prescribe an analgesic and give it regularly to prevent pain when the block wears off. ${K8(823)}</li>
      </ul>
    </div>
  </div>
  <h3>Continuous techniques</h3>
  <p>A child receiving a continuous or patient-controlled epidural infusion stays in hospital. ${K8(823)} Only selected children go home with an epidural catheter, usually those with chronic pain or those with cancer pain at the end of life. ${K8(823)}</p>
  <p>Peripheral catheters used at home have been shown to provide good analgesia with few complications; one centre has also treated complex regional pain syndrome this way. ${K8(823)} A disposable elastomeric pump makes home care easier and may reduce the nursing burden. ${K8(823)} The book regards this practice as still under evaluation. ${K8(823)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36b-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">3 five-statement true–false questions on contraindications, LAST and doses, finding the nerve and safety.</p>
  <div data-viz="mtf" data-q="kl36b-1"></div>
  <div data-viz="mtf" data-q="kl36b-2"></div>
  <div data-viz="mtf" data-q="kl36b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl36b-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>Sample exam scenario. You are planning a caudal block under general anaesthesia in a seven-month-old, 8 kg infant. During the bupivacaine injection the QRS widens and bradycardia begins. What would you suspect, how would you manage it and how could you have prevented it?</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><strong>Diagnosis:</strong> Local anaesthetic systemic toxicity; the most likely cause is intravascular injection. ${K8(818)} General anaesthesia masks the early neurological symptoms, and in a child the cardiac signs are simultaneous with them. ${K8(818)}</li>
    <li><strong>First minute:</strong> Stop the injection ${K8(823)}, secure oxygenation and, if needed, start chest compressions. ${K8(818)}</li>
    <li><strong>Calculation according to K8 (for the ASRA difference see the Atlas note in the LAST section):</strong> for 8 kg, adrenaline 1–2 µg/kg = 8–16 µg, in small incremental boluses. ${K8(818)} 20% Intralipid 2–5 mL/kg = 16–40 mL; if there is no response, up to a total of 80 mL (10 mL/kg). If VF persists, 2–4 J/kg = 16–32 J. ${K8(818)}</li>
    <li><strong>Dose check:</strong> For plain bupivacaine the upper limit is 2 mg/kg = 16 mg; in a 0.25% solution, 6.4 mL. ${K8(820)} At this age AGP may be low and free drug increases. ${K8(818)}</li>
    <li><strong>Prevention:</strong> First intravenous access and full monitoring ${K8(822)}; an adrenaline test dose of 0.1 mL/kg = 0.8 mL, watching the ECG for 30–60 seconds. ${K8(823)} Watching the spread of the drug with ultrasound. ${K8(822)}</li>
    <li><strong>Contraindication screening from the start:</strong> Severe coagulopathy, severe infection, raised pressure from an intracranial tumour, untreated hypovolaemia, true allergy, risky chemotherapy, a lesion at the entry site, parental refusal; signs of a tethered cord on the back. ${K8(817)}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw a possible ECG course in LAST on a single strip: normal QRS → wide QRS and bradycardia → torsade de pointes → VF or asystole. ${K8(818)} Underneath, write the treatment steps and the doses per kilogram. ${K8(818)}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) In the same child, would an epidural after tibial nailing mask compartment syndrome? ${K8(817)} (2) On the stimulator the muscle response persists at 0.3 mA; what do you do? ${K8(821)} (3) Why do you monitor an infant for 2 hours after a ropivacaine block? ${K8(823)} (4) What is the maximum duration of an epidural ropivacaine infusion in a two-month-old infant? ${K8(820)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36b-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>For peripheral block the only absolute medical contraindication is true local anaesthetic allergy; for neuraxial block, severe coagulopathy, severe infection, raised pressure from an intracranial tumour, untreated hypovolaemia and an entry-site lesion are also contraindications. ${K8(817)}</li>
    <li>Adequate analgesia does not mask compartment syndrome; the limb at risk is monitored and, at high risk, pressure is measured invasively. ${K8(817)}</li>
    <li>In LAST, look for QRS widening. ${K8(818)} Secure oxygenation, start chest compressions if needed and do not delay the specific lipid treatment. ${K8(818)}</li>
    <li>The risk is higher in the first 6 months (0.4%) than at later ages (0.1%), and higher with central block than with peripheral block. ${K8(819)}</li>
    <li>In K8 the upper limits of plain solutions are 2 mg/kg for bupivacaine, 3 for levobupivacaine and ropivacaine, and 5 for lidocaine (excluding Bier block and spinal anaesthesia). ${K8(820)}</li>
    <li>In a child, a motor response persisting below 0.5 mA is a sign to withdraw the needle. ${K8(821)}</li>
    <li>In caudal block, forward displacement of the posterior dura is an indicator of success. ${K8(822)}</li>
    <li>The test dose is 0.1 mL/kg (maximum 3 mL) with ECG monitoring for 30–60 seconds; in an infant after a short procedure, monitoring in the PACU for up to 2 hours after the block. ${K8(823)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="36b"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/36a">← Paediatric regional anatomy, local anaesthetic pharmacokinetics (AGP, erythrocyte, CYP), additives and indications</a>
    <a href="#/dersler/klinik/36c">Next: Paediatric neuraxial blocks: caudal, lumbar/thoracic epidural and neonatal spinal anaesthesia →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler };
  }

  VERI.sorular['kl36b-1'] = soru(
    1,
    'Which of the following are true about contraindications and high-risk situations for regional blocks in children?',
    'K8 C2 B76 · Contraindications',
    [
      { t: 'Continuous epidural analgesia is absolutely contraindicated in children with high-risk fractures because it prevents early diagnosis of compartment syndrome.', d: false, n: 'False. Adequate analgesia, including continuous epidural analgesia, does not hinder early diagnosis; unbearable pain is a late sign. [[K8 C2 s. 817]]' },
      { t: 'The only absolute medical contraindication to peripheral nerve block is true allergy to local anaesthetics.', d: true, n: 'True. Coagulopathy, septicaemia and hypovolaemia are not absolute contraindications to peripheral block. [[K8 C2 s. 817]]' },
      { t: 'Spina bifida occulta is an absolute contraindication to neuraxial block.', d: false, n: 'False. Minor or limited malformations such as hemivertebra, spina bifida occulta and Scheuermann disease do not preclude neuraxial block. [[K8 C2 s. 817]]' },
      { t: 'Controlled epilepsy is not a contraindication to neuraxial block.', d: true, n: 'True. Controlled epilepsy is not a contraindication to regional anaesthesia, including neuraxial block. [[K8 C2 s. 817]]' },
      { t: 'In a child with coagulopathy, an infraclavicular block is the safest option because pressure is easy to apply if an artery is injured.', d: false, n: 'False. In infraclavicular and psoas compartment blocks, pressure is difficult or impossible to apply; these techniques are avoided. [[K8 C2 s. 817]]' }
    ]
  );

  VERI.sorular['kl36b-2'] = soru(
    2,
    'Which of the following are true about local anaesthetic toxicity and drug doses in children?',
    'K8 C2 B76 · Complications and choice of drug',
    [
      { t: 'General anaesthesia masks the early neurological symptoms of systemic toxicity.', d: true, n: 'True. Tinnitus, weakness and a metallic taste in the mouth go unnoticed under general anaesthesia. [[K8 C2 s. 818]]' },
      { t: 'In children, the signs of cardiovascular toxicity appear simultaneously with cerebral toxicity.', d: true, n: 'True. The book regards this as the greatest difference between adults and children. [[K8 C2 s. 818]]' },
      { t: 'For conduction blocks other than Bier block and spinal anaesthesia, the recommended maximum dose of bupivacaine without adrenaline is 4 mg/kg.', d: false, n: 'False. For plain bupivacaine the dose is 2 mg/kg (maximum 150 mg), and in a solution with adrenaline 3 mg/kg (maximum 200 mg). [[K8 C2 s. 820]]' },
      { t: 'In an infant under three months, epidural ropivacaine infusion should not be continued for longer than 36 hours.', d: true, n: 'True. Although ropivacaine is predictable in a 48–72 hour infusion, the limit at this age is 36 hours. [[K8 C2 s. 820]]' },
      { t: 'In continuous infusion, the plasma level of bupivacaine falls because its clearance increases over time.', d: false, n: 'False. The plasma level of bupivacaine rises in proportion to the duration of the infusion and its clearance falls. [[K8 C2 s. 820]]' }
    ]
  );

  VERI.sorular['kl36b-3'] = soru(
    3,
    'Which of the following are true about performing blocks, monitoring and discharge in children?',
    'K8 C2 B76 · Finding the nerve, ultrasound and safety',
    [
      { t: 'In a child, a motor response persisting at a current below 0.5 mA is the target sought before starting the injection.', d: false, n: 'False. If the response persists below 0.5 mA, the needle is withdrawn to avoid intraneural injection. [[K8 C2 s. 821]]' },
      { t: 'The recommended volume of the adrenaline test dose is 0.5 mL/kg.', d: false, n: 'False. The volume is 0.1 mL/kg and does not exceed 3 mL; the ECG is monitored for 30–60 seconds. [[K8 C2 s. 823]]' },
      { t: 'Forward displacement of the posterior dura on ultrasound during caudal injection indicates the success of the block.', d: true, n: 'True. This displacement seen while saline or local anaesthetic is injected is an indicator of success. [[K8 C2 s. 822]]' },
      { t: 'In a child under light anaesthesia, the most reliable way to test the sensory block is to measure skin temperature.', d: false, n: 'False. The most reliable test is a gentle pinch; the skin temperature method is not suitable. [[K8 C2 s. 823]]' },
      { t: 'In a child with an adequate home environment, a persisting sensory block alone is a barrier to discharge.', d: false, n: 'False. Unless the home environment is inadequate, a persisting sensory block is not regarded as a barrier to early discharge. [[K8 C2 s. 823]]' }
    ]
  );
})();
