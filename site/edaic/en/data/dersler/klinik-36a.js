VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl36a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (baslik, bas, satir) =>
    `<div class="tbl-wrap"><table class="tbl"><caption>${baslik}</caption><thead><tr>${bas.map((b) => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${satir.map((r) => (r.length === 1 ? `<tr><th scope="colgroup" colspan="${bas.length}">${r[0]}</th></tr>` : `<tr>${r.map((h) => `<td>${h}</td>`).join('')}</tr>`)).join('')}</tbody></table></div>`;

  const NAV = [
    ['omurga', 'Spine and needle path'],
    ['kilif', 'Sheath, fat, myelin'],
    ['agri', 'Pain, anxiety, circulation'],
    ['protein', 'AGP, HSA, red cells'],
    ['emilim', 'Absorption: Cmax, Tmax'],
    ['doz', 'Repeat dose and infusion'],
    ['karaciger', 'Distribution and CYP'],
    ['toksisite', 'Toxicity thresholds'],
    ['aditif', 'Additives'],
    ['endikasyon', 'Indications and technique'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Summary']
  ];

  SAYFALAR['dersler/klinik/36a'] = {
    grup: 'dersler',
    eyebrow: 'Clinical · Chapter 36 · Lesson 36a · Miller supplement',
    baslik: 'Anatomy for paediatric regional anaesthesia, pharmacokinetics of local anaesthetics (AGP, erythrocytes, CYP), additives and indications',
    lede: `In the infant the cord ends lower and local anaesthetic enters the nerve more easily, but the free drug fraction in the blood is high and elimination is slow. A dilute solution produces an effective block. Repeated doses and infusions carry a risk of drug accumulation. ${K8('808–813')}`,
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl36a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl36a-omurga">
  <h2>Spine, spinal cord and the path of the needle</h2>
  <p class="intro">In K8’s schematic account the conus medullaris ends at L3 or L4 and the dura mater at S3 or S4 in the neonate. Adult levels (conus L1, dural sac S2) are not reached until the end of the first year. ${K8(808)}</p>
  ${sekil('omurga', 'From the neonatal sacrum to the adult spine', `Proportions are schematic; the termination levels are the examples in K8. Individual levels cannot be determined from this drawing. ${K8('808–810')}`)}

  <p>Early in development the spinal cord fills the whole spinal canal; later the vertebrae grow faster than the cord. A term neonate weighs 3–3.5 kg and measures 50 cm. Over 10–15 years weight increases more than 12-fold and length more than 3-fold. Landmarks also keep shifting with growth. ${K8('808–809')}</p>

  ${tablo(`Anatomical feature, hazard and implications for needle placement ${K8(810)}`, ['Feature', 'Consequence', 'Practice'], [
    ['The cord ends lower', 'Risk of direct trauma to the cord is higher', 'Avoid epidural approaches above L3 where possible'],
    ['The dural sac lies lower', 'The dura can be punctured accidentally', 'Check for CSF leakage with every approach, including the caudal approach. Use a lower level for epidural access where possible'],
    ['Vertebrae and bones are cartilaginous', 'Little resistance to a sharp needle; trauma to the ossification centre and bacterial contamination can occur', 'Use a short needle with a short bevel rather than a thin, sharp one; do not force or advance against resistance'],
    ['Sacral vertebrae are unfused', 'Sacral intervertebral spaces remain open', 'An intervertebral sacral epidural approach can be used throughout childhood'],
    ['Spinal curves develop late', 'Cervical lordosis forms at 3–6 months, lumbar lordosis at 8–9 months', 'Before 6 months the epidural needle is kept in the same direction at every level; afterwards the direction changes according to the curves'],
    ['The coccygeal axis changes but the sacral hiatus does not grow', 'The hiatus becomes relatively smaller with age', 'After 6–8 years the hiatus is harder to find and caudal blocks fail more often'],
    ['Iliac crests ossify and grow late', 'In the infant Tuffier’s line crosses the spine at or below L5', 'The line passes through the L5–S1 space instead of L4–L5']
  ])}

  <p>Damage to cartilage can later impair bone and joint development. Therefore avoid bony contact, especially in the infant. The same cartilaginous structure makes it easier for X-rays and ultrasound to pass through. ${K8(809)}</p>
  <p>There is a single spinal curve at birth. The later curves are also not fixed for most of childhood; they flatten with forced flexion. This flexibility and the absence of osteophytes are advantages for blocks. ${K8(809)}</p>
  <p>Congenital malformations, genetic disorders or cerebral palsy due to fetal and neonatal asphyxia may require surgery. The aim is to improve mobility or ease adaptation to normal childhood life. ${K8(809)}</p>
  <p>The adult–child comparison of levels is in <a href="#/dersler/klinik/22a">Lesson 22a</a>, and the basic caudal block is in <a href="#/dersler/klinik/19c">Lesson 19c</a>.</p>
  <div class="note plain"><b>Atlas note.</b> The book’s table defines Tuffier’s line as the line joining the anterior superior iliac spines. In fact, it joins the highest points of the iliac crests. ${K8(810)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36a-kilif">
  <h2>Loose sheath, fluid fat and thin myelin</h2>
  <p class="intro">In the infant local anaesthetic both spreads further and enters the nerve fibre more easily. The block therefore starts quickly, is achieved with a dilute solution and lasts a shorter time. ${K8('809, 811')}</p>
  ${sekil('miyelin', 'The same drug, two different nerves and the epidural space', `Particle number and time are schematic; “at least twice” and 1.25 mL/kg are from the book. ${K8(809)}`)}

  <ul>
    <li><b>Myelin.</b> Myelination begins in the cervical neuromeres in the fetal period, proceeds cephalad and caudad, and is not complete before 12 years of age. Incomplete myelination is the main reason infants cannot walk. ${K8(809)}</li>
    <li><b>Concentration.</b> A dilute solution gives a block of the same quality as a solution at least twice as concentrated in the adult. ${K8(809)}</li>
    <li><b>Duration.</b> Little drug is retained in and released from the myelin; local blood flow and vascular absorption are high. The duration of the block is shortened. ${K8(809)}</li>
    <li><b>Loose sheath.</b> Fascia and perineurovascular sheaths are loosely attached to the underlying structures. Extensive spread produces a high-quality block, but the drug may inadvertently reach distant nerves and spaces. ${K8(809)}</li>
    <li><b>Epidural fat.</b> It is very fluid up to 6–7 years. The drug spreads further longitudinally and circumferentially and also leaks continuously along the root sheaths. ${K8('809, 811')}</li>
  </ul>
  <p>Because of this leakage, an epidural block requires a relatively large volume (up to 1.25 mL/kg), whereas a smaller volume is enough for a peripheral block. ${K8('809–810')} An excellent block can be obtained with caudal anaesthesia up to 6–7 years. ${K8(810)}</p>
  <p>The target of the drug is the voltage-gated sodium channel in the nerve fibre. Only the non-ionised molecule crosses the membrane; the rate depends on the number and thickness of the sheaths, which increase with age. ${K8(811)} The chemical properties and mechanism of action are the same in the child (<a href="#/dersler/farmakoloji/11a">Pharmacology 11a</a>); the real difference lies in pharmacokinetics. ${K8(811)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36a-agri">
  <h2>Pain, anxiety and circulation</h2>
  <p class="intro">The neonate’s response to a painful stimulus may be prolonged. C fibres have been fully functional since early fetal life, whereas the inhibitory pathways are immature at birth. ${K8(809)}</p>
  ${sekil('agri', 'Dorsal horn in the two weeks after birth', `The time course is from the book; the curve and numbers are schematic. ${K8(809)}`)}

  <p>Somatic pain has three components: motivational-directive, sensory-discriminative and cognitive-evaluative. The first is carried by unmyelinated C fibres (“slow” or “true” pain). This pain produces protective reflexes such as autonomic reaction, muscle contraction and rigidity. ${K8(809)}</p>
  <p>The connection between the C fibre and the dorsal horn neuron does not mature before the second week. Nevertheless, the stimulus produces a prolonged response, probably because large amounts of substance P are produced, causing excessive depolarisation of neighbouring neurons. Substance P receptors decrease in the first 2 weeks, inhibitory control develops and the exaggerated response fades. ${K8(809)}</p>
  <ul>
    <li>Painful procedures in the neonatal period alter the later pain response. The effect depends on the infant’s developmental level and accumulated pain experience. ${K8(809)}</li>
    <li>The behavioural response to a noxious procedure is exaggerated in term neonates and blunted in preterm neonates. ${K8(809)}</li>
    <li>If a local anaesthetic or opioid is given before the procedure, signs of pain are reduced and long-term behavioural change is smaller. ${K8(809)}</li>
    <li>The child cannot fully express distress. The severity of pain and the effect of treatment are monitored with age-appropriate, reliable scales. ${K8(809)}</li>
  </ul>

  <div class="cols">
    <div class="card">
      <h3>How does the child perceive a block?</h3>
      <ul>
        <li>An unfamiliar environment, separation from parents and fear of needles increase anxiety. Children under 10 years have not fully acquired body image; they cannot clearly distinguish nearby regions such as the arm and forearm. ${K8(815)}</li>
        <li>Paraesthesia and differential block (“touch is not pain”) are not understood. The nerve and space are located by methods that need no cooperation: loss of resistance, nerve stimulation, ultrasound. ${K8(815)}</li>
        <li>To prevent panic and sudden movement, sedation or light general anaesthesia may be needed before the block. ${K8(815)} With a hazardous technique most patients need deep sedation or general anaesthesia. ${K8(810)}</li>
        <li>Prospective registry data showed no adverse effect on outcomes whether the child was awake or asleep during the block. ${K8(815)}</li>
        <li>A pain-free period raises the morale of the child, family and nurses. Surgeons also welcome a patient who is awake and calm. The expected motor or sensory block, however, can frighten children, especially those aged 3–5 years, even when explained beforehand; a friendly environment, empathy and additional explanation reduce anxiety. ${K8(815)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Stress response and haemodynamics</h3>
      <ul>
        <li>Surgery produces a neuroendocrine stress response that disturbs metabolic state and immune function. Epidural anaesthesia attenuates this response and may even suppress it. ${K8(814)}</li>
        <li>Central block does not affect left ventricular function; up to at least 8 years there is almost no measurable haemodynamic effect. ${K8(814)}</li>
        <li>The causes are sympathetic immaturity, the heart’s limited autonomic adaptation and the small size of the lower limb vascular bed. ${K8(810)}</li>
        <li>Mean arterial pressure (MAP), left ventricular end-diastolic diameter, ejection fraction and velocity of fibre shortening do not change. Pulmonary Doppler flow velocity, however, decreases, probably because pulmonary artery resistance rises. ${K8(814)}</li>
        <li>Preloading with saline is not recommended in the child. Even in the adolescent, fluid or a vasoactive agent is rarely needed. ${K8(814)}</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl36a-protein">
  <h2>Binding in the blood: AGP, albumin and red cells</h2>
  <p class="intro">Toxicity is caused by the unbound drug. Because both binding proteins are low in the infant, the free fraction is usually raised. ${K8(811)} In Table 76.2 the binding of ropivacaine is the same in the infant and the adult. ${K8(813)}</p>
  ${sekil('baglanma', 'What binds the drug in the capillary?', `Molecule numbers are schematic; AGP, affinity, haematocrit and the fraction bound to red cells are from the book. ${K8(811)}`)}

  ${tablo(`Three binders ${K8(811)}`, ['Binder', 'Feature', 'In neonates and infants'], [
    ['α₁-acid glycoprotein (AGP, orosomucoid)', 'Affinity 5000–10 000 times that of HSA; the main protector', '0.2–0.3 g/L at birth; does not reach adult level (0.7–1.0 g/L) before 1 year'],
    ['Human serum albumin (HSA)', 'Low affinity; many drugs compete for the same sites', 'Low in the first months, especially in the premature and fasting infant; protection falls further in the postoperative period'],
    ['Red cell', 'Retains 20–30% of the total dose depending on drug and haematocrit; generally has very little effect on kinetics', 'A trap in the neonate, a weak buffer in the infant']
  ])}

  <div class="cols">
    <div class="card">
      <h3>Neonate: the red cell trap</h3>
      <p>Haematocrit can exceed 70% and the red cells are large (physiological macrocytosis). Their retention of drug lowers C<sub>max</sub> after a single dose. Secondary release, however, prolongs the half-life of all local anaesthetics. ${K8(811)}</p>
    </div>
    <div class="card">
      <h3>Infant: physiological anaemia</h3>
      <p>The red cell store shrinks. When the protein sites are saturated, that is, when a toxic level is approached, the protective effect of the red cell decreases; this applies only after a single injection. ${K8(811)}</p>
    </div>
  </div>

  <p>AGP rises with stress: it may be raised particularly in the infant with infection and in emergency surgery. An increase in bound drug may change the free fraction of ropivacaine and protect against toxicity after a single injection. ${K8(811)}</p>
  <p>Even so, one should not rely on this rise to increase the dose. In liver failure the postoperative rise in AGP may not occur. The book recommends that, even if there is a rise, the maximum dose of all amino-amides be reduced considerably in the infant. ${K8(811)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36a-emilim">
  <h2>Absorption: how high is the peak, and when?</h2>
  <p class="intro">Non-ionised local anaesthetic readily crosses the capillary wall at the injection site. In the infant cardiac output and local blood flow are 2–3 times those of the adult; systemic absorption rises accordingly. Vasoactive agents such as adrenaline are quite effective in slowing this absorption. ${K8(811)}</p>
  ${sekil('emilim', 'Has the peak passed when the child leaves recovery?', `Curve shape and height are schematic; T<sub>max</sub> values are from the book. ${K8(811)}`)}

  <ul>
    <li><b>Epidural absorption.</b> Similar kinetics have been reported in children and infants. The younger the patient, the less pronounced the biphasic pattern, the higher the C<sub>max</sub> and the steeper the decline. ${K8(811)}</li>
    <li><b>Bupivacaine.</b> T<sub>max</sub> is about 30 minutes irrespective of age. ${K8(811)} The book’s summary table, however, states that increased regional blood flow generally shortens T<sub>max</sub> and the duration of the block. ${K8(810)}</li>
    <li><b>Ropivacaine is the exception.</b> After caudal or lumbar epidural block in the infant, T<sub>max</sub> extends up to 2 hours and C<sub>max</sub> rises. Enzyme immaturity, slow absorption, small volume of distribution and the drug’s own vasoconstrictor effect may play a part. ${K8(811)}</li>
    <li><b>Levobupivacaine.</b> In children under 2 years of age given a caudal dose of 2 mg/kg, C<sub>max</sub> is 0.41–2.42 µg/mL (0.91 ± 0.40); this is higher than with racemic bupivacaine at the same dose. In infants under 3 months, T<sub>max</sub> is 50 minutes instead of 30 because clearance is reduced. ${K8(811)}</li>
  </ul>
  <p>Surgery in the infant is short. A child given ropivacaine may have left not only the operating theatre but also the recovery unit before the peak is reached. ${K8(811)}</p>

  <h3>Other injection sites</h3>
  <ul>
    <li><b>Mucosa.</b> Absorption is increased in the infant; topical mucosal anaesthesia has long been considered contraindicated. The book lists special transmucosal patches or diluted lidocaine spray as options if appropriate precautions are taken. Topical lidocaine can make laryngomalacia more evident. ${K8(812)}</li>
    <li><b>Skin (EMLA).</b> The peak comes after 4 hours and is low: even under 6 months, lidocaine &lt; 200 ng/mL and prilocaine &lt; 131 ng/mL. ${K8(812)} The pharmacology of the mixture is in <a href="#/dersler/farmakoloji/11b">Pharmacology 11b</a>.</li>
    <li><b>Compartment blocks</b> (fascia iliaca, umbilical, ilioinguinal, pudendal). The same biphasic curve as with epidural is seen. The absorptive surface is wide: a concentrated solution, especially 0.5% ropivacaine, can produce a potentially toxic peak, whereas a dilute solution leaves a fairly low level. ${K8(812)}</li>
    <li><b>Peripheral nerve.</b> Absorption is biphasic. C<sub>max</sub> and T<sub>max</sub> vary with the drug, adrenaline and site. The more distal the injection, the slower the absorption. ${K8(812)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36a-doz">
  <h2>Repeat doses and continuous infusion</h2>
  <p class="intro">With a repeat dose the aim is to keep C<sub>max</sub> within the range of the first injection. For this the epidural dose is reduced. ${K8(811)}</p>
  ${sekil('tekrar', 'Second and third injections: how much and when?', `The fill level of each syringe shows the dose as a fraction of the first dose. Accumulation curves are schematic and do not show the drug-specific peak time. ${K8(812)}`)}

  ${tablo(`Two options for the second injection ${K8(812)}`, ['Second dose', 'Lidocaine, mepivacaine, prilocaine', 'Bupivacaine, levobupivacaine, ropivacaine'], [
    ['One third of the first dose', 'No earlier than 30 minutes', 'No earlier than 45 minutes'],
    ['Half of the first dose', 'At 60 minutes (chloroprocaine is also in this group)', 'At 90 minutes']
  ])}
  <p>The same interval is specified for subsequent injections. The book’s statements “half of the second dose” and “one sixth of the first dose” agree only in the one-third option. In the half-dose option the third dose is unclear. ${K8(812)}</p>

  ${sekil('infuzyon', 'Does the concentration reach a plateau?', `Curves are schematic. The rate is scaled for each drug to its own reference rate. In the infant the rate is the bupivacaine equivalent. The dashed curve shows accumulation, which can occur in some infants up to 9 months of age. ${K8(812)}`)}
  ${tablo(`Continuous infusion rate ${K8(812)}`, ['Patient', 'Drug', 'Rate'], [
    ['Adolescent', 'Bupivacaine, levobupivacaine', 'About 0.3 mg/kg/h'],
    ['Adolescent', 'Ropivacaine', 'About 0.4 mg/kg/h'],
    ['Infant older than 4 months', 'Bupivacaine or equivalent', 'At most 0.25 mg/kg/h'],
    ['Infant younger than 4 months', 'Bupivacaine or equivalent', 'At most 0.2 mg/kg/h']
  ])}
  <p>The aim is steady state at 24 hours after surgery. In infants under 4 months (sometimes up to 9 months of age) racemic bupivacaine does not reach a plateau even at 48 hours and can cause toxicity even at a “safe” rate. The book prefers levobupivacaine or ropivacaine in this group. For ropivacaine it reports a plateau from hour 24. For levobupivacaine there are contradictory results on the same page. ${K8(812)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36a-karaciger">
  <h2>Volume of distribution, CYP maturation and half-life</h2>
  <p class="intro">The large extracellular fluid volume of the infant reduces the peak and the danger of toxicity with a single dose. In the same infant, low clearance makes accumulation of repeated doses easier. ${K8('812–813')}</p>
  ${sekil('cyp', 'Which enzyme is working in the hepatocyte?', `Enzyme activities are qualitative (low, high); do not read them as percentages. ${K8(813)}`)}

  <ul>
    <li><b>Bupivacaine.</b> In the adult it is mainly metabolised by CYP3A4. This enzyme is lacking in the infant, but the highly active fetal CYP3A7 works with almost the same efficiency. ${K8(813)}</li>
    <li><b>Ropivacaine and levobupivacaine.</b> Both are metabolised mainly by CYP1A2 and to a lesser extent by CYP3A4. CYP1A2 is not fully functional before the third year. ${K8(813)}</li>
    <li><b>The clinical consequence is limited.</b> Clearance falls and T<sub>max</sub> is delayed; only with ropivacaine does C<sub>max</sub> rise, within acceptable limits. This does not prevent use in neonates and infants. ${K8(813)}</li>
    <li><b>Phase I and II.</b> In phase I, CYP450 oxidises the amide bond in the hepatic microsomes. In phase II, glucuronic acid or an amino acid is added; the water-soluble, non-toxic product is easily excreted. ${K8(813)}</li>
    <li><b>Phase II maturity.</b> Glucuronide conjugation is immature until the third year. Sulphoconjugation is fairly effective even in the first months. ${K8(813)}</li>
  </ul>

  ${tablo(`Kinetics of amino-amides by age (Table 76.2, volume unit from the text) ${K8('812–813')}`, ['Drug, age', 'Protein binding (%)', 'Vd<sub>ss</sub> (L/kg)', 'Clearance (mL/kg/min)', 't½β (hours)'], [
    ['Lidocaine, neonate', '25', '1.4–4.9', '5–19', '2.9–3.3'],
    ['Lidocaine, adult', '55–65', '0.2–1.0', '11–15', '1.0–2.2'],
    ['Mepivacaine, neonate', '36', '1.2–2.8', '1.6–3', '5.3–11.3'],
    ['Mepivacaine, adult', '75–80', '0.6–1.5', '10–13', '1.7–6.9'],
    ['Bupivacaine, neonate', '50–70', '3.9 (±2.01)', '7.1 (±3.2)', '6.0–22.0'],
    ['Bupivacaine, adult', '95', '0.8–1.6', '7–9', '1.2–2.9'],
    ['Levobupivacaine, infant', '50–70', '2.7', '13.8', '4'],
    ['Levobupivacaine, adult', '95', '0.7–1.4', '28–39', '1.27 ± 0.37'],
    ['Ropivacaine, infant', '94', '2.4', '6.5', '3.9'],
    ['Ropivacaine, adult', '94', '1.1 ± 0.25', '4–6', '1.15 ± 0.41']
  ])}
  <p><b>Reading the table.</b> With the book’s approximate formula, the adult levobupivacaine row gives at most 0.58 hours and the ropivacaine row, with the mean volume, gives 2.12–3.18 hours. These do not agree with the 1.27 and 1.15 hours in the table. ${K8(813)}</p>

  <p>In the book’s half-life calculation, volume and clearance are converted to the same volume unit (mL/kg and mL/kg/min give the result in minutes). <b>t½β = 0.693 × Vd<sub>ss</sub> ÷ clearance</b>. After 1 year of age t½β is the same as in the adult; the large Vd is balanced by increased clearance. In the child the liver is 4% of body mass (2% in the adult) and its blood flow is relatively high. ${K8(813)}</p>
  <p>Before 1 year of age, because clearance is low, the half-life of all local anaesthetics is prolonged. Bricker and colleagues, however, found no marked difference between infants and adults. ${K8(813)}</p>

  ${tablo(`Body fluid (% of body weight) ${K8(813)}`, ['Compartment', 'Preterm', 'Term neonate', 'Infant', 'Child', 'Adult'], [
    ['Total', '80–85', '70–75', '65', '55–60', '50–55'],
    ['Intracellular', '20–25', '30–35', '35', '35–40', '40–45'],
    ['Extracellular', '55–60', '45', '30', '20–25', '20']
  ])}
  <p>After an intravenous dose Vd<sub>ss</sub> is 1–2 L/kg for all amino-amides. By other routes, especially with long-acting agents, the “flip-flop” effect enlarges the calculated volume considerably. In the infant repeated doses accumulate: plasma concentration and half-life rise while clearance falls. ${K8(812)}</p>

  <div class="cols">
    <div class="card">
      <h3>Passage through the lung and liver</h3>
      <ul>
        <li>The lung takes up amino-amide from venous blood; it temporarily lowers the level reaching the coronary and cerebral arteries. ${K8(812)}</li>
        <li><b>With a right-to-left shunt</b> this filter is bypassed, and even a small dose can be toxic. Drugs such as propranolol markedly reduce pulmonary extraction. ${K8(812)}</li>
        <li>Short-acting agents have high hepatic extraction (0.65–0.75 for lidocaine), which depends mainly on hepatic blood flow. The effect of changes in plasma concentration is limited. ${K8(812)}</li>
        <li>Levobupivacaine clearance rises after a single dose in the first months. During continuous infusion (even at 0.0625%), clearance tends to fall by nearly as much as it does with racemic bupivacaine; no plateau forms. ${K8(812)}</li>
      </ul>
      <p>The last point contradicts the same book’s preference for levobupivacaine in infusion because it gives a plateau; paediatric data are limited. ${K8(812)}</p>
    </div>
    <div class="card">
      <h3>Esters and placenta</h3>
      <ul>
        <li>Plasma cholinesterase activity is low at birth and reaches adult levels by 1 year. No adverse clinical consequence of this low level is expected. ${K8('812–813')}</li>
        <li>Amino-esters are hydrolysed by plasma cholinesterase. In the book hydrolysis rates are given as 4.7 for chloroprocaine, 1.1 for procaine and 0.3 for cocaine. The printed unit “mol/mL/hour” is doubtful and should not be used in calculations. Procaine and chloroprocaine are also partly broken down by hepatic cholinesterases. ${K8('812–813')}</li>
        <li>The umbilical vein/maternal artery blood concentration ratio is 0.85 for prilocaine, 0.73 for lidocaine and 0.32 for bupivacaine; protein binding affects transfer. ${K8(812)}</li>
        <li>D-bupivacaine crosses the placenta more than L-bupivacaine; this difference is seen only with an adrenaline-containing solution. ${K8(812)}</li>
        <li>Because most esters are hydrolysed rapidly, their transfer is not a problem. Tetracaine and cocaine are hydrolysed slowly and are used topically (tetracaine is also used for spinal anaesthesia); their systemic uptake is slow and levels are low. ${K8(812)}</li>
      </ul>
    </div>
  </div>

</section>

<section class="wrap blk ders-sec" id="kl36a-toksisite">
  <h2>Toxicity and free drug concentration</h2>
  <p class="intro">An infant with low binding carries more free drug than an adult at the same total level. The risk of systemic toxicity may therefore be increased. ${K8(814)}</p>
  ${sekil('serbest', 'From total level to free level', `Calculation: free = total × (1 − bound fraction). Binding fractions are from Table 76.2; thresholds are from adult volunteer data. ${K8('813–814')}`)}

  ${tablo(`Reported plasma thresholds (free levels from adult volunteers) ${K8('813–814')}`, ['Measured', 'Drug', 'Level'], [
    ['Total, neurological signs', 'Lidocaine, mepivacaine', '7–10 µg/mL'],
    ['Total, intraoperative', 'Bupivacaine', '1.5–2 µg/mL'],
    ['Total, postoperative', 'Bupivacaine', '2–2.5 µg/mL'],
    ['Free', 'Bupivacaine', '0.3 µg/mL'],
    ['Free', 'Levobupivacaine, ropivacaine', '0.6 µg/mL']
  ])}
  <p>The total concentration alone is insufficient to guide decisions: bupivacaine levels above 4 µg/mL without clinical signs have also been reported. ${K8(814)}</p>
  <p>In infants, cardiac toxicity usually develops at the same time as central nervous system toxicity rather than preceding it. ${K8(814)} Calculate the volume and concentration of the dose together. Lipid rescue therapy has reduced the incidence of serious complications. ${K8(808)} Treatment and maximum doses are in <a href="#/dersler/klinik/36b">Lesson 36b</a>.</p>
  <p>In the child, drug response is affected by enzyme maturation, alternative metabolic pathways and growing body surface area. Dosing by body surface area is the same as the adult calculation, but the area is difficult to calculate. In practice, dosing is based on weight. The dose must be recalculated as the child grows, and errors are not uncommon. ${K8(809)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36a-aditif">
  <h2>Additives: which, how much, at what age?</h2>
  <p class="intro">When choosing an additive, consider these questions. Does it prolong analgesia? Is it appropriate for the child’s age? When might it cause respiratory depression? ${K8(814)}</p>
  ${tablo(`Additive doses in K8 Table 76.4 ${K8(814)}`, ['Additive', 'Route', 'Recommended', 'Maximum'], [
    ['Morphine', 'Epidural', '30 µg/kg', '50 µg/kg'],
    ['Morphine', 'Intrathecal', '10 µg/kg', '20 µg/kg'],
    ['Fentanyl', 'Epidural', '1–1.5 µg/kg', '2.5 µg/kg'],
    ['Sufentanil', 'Epidural', '0.25–0.5 µg/kg', '0.75 µg/kg'],
    ['Clonidine', 'Epidural or along a peripheral nerve', '1–1.5 µg/kg', '2 µg/kg'],
    ['Ketamine (preservative-free, preferably S-ketamine)', 'Epidural, sometimes along a peripheral nerve', '0.5 mg/kg', '1 mg/kg']
  ])}
  ${sekil('opioid', 'Epidural morphine: plasma peak at 10 minutes, effect in the CSF', `Curve height is schematic; 10 minutes, 10 ng/mL and 12–24 hours are from the book. ${K8(814)}`)}

  <ul>
    <li><b>Morphine.</b> After an epidural dose the plasma peak comes at 10 minutes but is too low for analgesia. The CSF level is very high; it takes 12–24 hours to fall below the minimum effective level (about 10 ng/mL). ${K8(814)}</li>
    <li><b>Half-life.</b> The elimination half-life of neuraxial opioids is considerably prolonged in the neonate and infant. The CSF half-life is similar to that in plasma. ${K8(814)}</li>
    <li><b>Fentanyl, sufentanil.</b> They are lipid soluble. Unless repeated or infused, they do not prolong postoperative analgesia significantly; their effects are mainly systemic. ${K8(814)}</li>
  </ul>
  ${tablo(`Two patterns of respiratory depression ${K8(814)}`, ['Opioid', 'Course', 'Reported findings'], [
    ['Fentanyl, sufentanil', 'Acute', 'Sudden apnoea'],
    ['Overdose of epidural or intrathecal morphine', 'Delayed and progressive', 'Generalised itching, sedation, bradypnoea']
  ])}

  <div class="cols">
    <div class="card">
      <h3>Adrenaline (epinephrine)</h3>
      <ul>
        <li>5 mg/L (1/200 000) lowers C<sub>max</sub> and prolongs the block, especially under 4 years. ${K8(814)}</li>
        <li>The small child is very sensitive to its arrhythmogenic effect; in a test dose it allows early recognition of accidental intravenous injection. ${K8(814)}</li>
        <li>The book considers concern about spinal ischaemia due to neuraxial adrenaline unjustified. Even so, many anaesthetists recommend 2.5 mg/L (1/400 000) in neonates and infants; this level reduces the absorption rate of caudal bupivacaine by 25%. ${K8(814)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Clonidine</h3>
      <ul>
        <li>It is an α₂-agonist. It increases the duration of the block approximately 2-fold without compromising haemodynamic stability and lowers the C<sub>max</sub> of the local anaesthetic. ${K8(814)}</li>
        <li>Mild sedation lasting 1–3 hours does not prevent discharge. It often reduces the need for a catheter, and therefore morbidity and cost. ${K8(814)}</li>
        <li><b>Avoid in the first 6 months.</b> Neonatal clearance is about one third of the adult’s; respiratory depression has been reported in neonates and young infants. ${K8(814)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Ketamine</h3>
      <ul>
        <li>It blocks the NMDA receptor and shares the local anaesthetic binding site on the sodium channel. ${K8(814)}</li>
        <li>At 0.25–0.5 mg/kg it prolongs analgesia for hours without serious side effects. ${K8(814)}</li>
        <li>It is not approved for this use in the USA. ${K8(814)}</li>
      </ul>
    </div>
  </div>
  <p>Corticosteroids, buprenorphine, neostigmine, tramadol and midazolam have been shown to provide analgesia. Side effects prevent their use in most patients. Their paediatric use is not approved in the USA and raises ethical questions. ${K8(814)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36a-endikasyon">
  <h2>Indications and choice of technique</h2>
  <p class="intro">In the child the main indication for regional block is analgesia, and the block is often performed under general anaesthesia. The data indicate that it is safe to perform the block while the child is asleep. ${K8(815)}</p>
  ${sekil('teknik', 'Touch the block site: ease, benefit–risk, ultrasound', `The ratings are from Table 76.5 in the book. ${K8(816)}`)}

  <h3>Regional block as the sole anaesthetic technique</h3>
  <p>Some children and adolescents want to be awake for surgery; if the block is adequate, especially for short procedures, there is no reason to refuse. It can also be considered where general anaesthesia carries serious risk: ${K8(815)}</p>
  <ul>
    <li>Emergency case in which fasting rules have not been observed: testicular torsion, incarcerated hernia. ${K8(815)}</li>
    <li>Inguinal hernia repair in an infant born prematurely with postconceptional age under 60 weeks: risk of severe postoperative apnoea. ${K8(815)}</li>
    <li>Severe acute or chronic respiratory failure; emergency intervention in serious metabolic or endocrine disorder. ${K8(815)}</li>
    <li>Neuromuscular disorder, myasthenia gravis, some porphyrias. ${K8(815)}</li>
    <li>Cervical instability (risk of tetraplegia at intubation): Chiari malformation, achondroplasia, Down syndrome. ${K8(815)}</li>
    <li>Anticipated difficult intubation: facial deformity, microstomia, mandibular hypoplasia, Hurler and Hunter syndromes. ${K8(815)}</li>
    <li>Epidermolysis bullosa: some blocks are an option with lower morbidity. ${K8(815)}</li>
  </ul>

  <h3>Analgesia and non-analgesic benefit</h3>
  <ul>
    <li><b>Surgical analgesia.</b> It offers the best risk–benefit ratio in orthopaedic (including scoliosis), thoracic, urological, and upper and lower abdominal surgery. ${K8(815)}</li>
    <li><b>Cardiac surgery.</b> It is controversial. K8 relays the ASRA recommendations, which mention heparinisation 60 minutes after the block. However, many anaesthetists avoid neuraxial block in a child who will receive anticoagulants. ${K8(815)}</li>
    <li><b>Procedural pain.</b> It is predictable; it is mostly prevented by topical anaesthesia or infiltration. ${K8(815)}</li>
    <li><b>Perineural catheter.</b> The decision depends on the expected duration of pain: major orthopaedic surgery, hand or foot amputation, painful physiotherapy for days (knee arthroscopy and repair). ${K8(815)}</li>
    <li><b>Limb trauma.</b> A peripheral block allows dressing and temporary fracture stabilisation without interfering with monitoring of head injury or haemodynamic disturbance. Precautions are taken so as not to mask compartment syndrome. ${K8(815)}</li>
    <li><b>Non-surgical pain.</b> Herpes zoster, AIDS, mucosal and cutaneous lesions, cancer. ${K8(815)} In sickle cell disease, epidural analgesia can be useful during a vaso-occlusive crisis or localised thoracic syndrome. ${K8(816)}</li>
    <li><b>Chronic pain and palliation.</b> In phantom limb pain and complex regional pain syndrome, an epidural, stellate ganglion block or continuous peripheral block facilitates rehabilitation. ${K8(816)}</li>
    <li><b>Refractory pain.</b> A long-term perineural catheter in chronic hip dislocation and continuous epidural in erythromelalgia have been successful. In cancer pain, when drugs are insufficient or adverse effects are numerous, almost every technique has been reported, including intrathecal infusion and coeliac or brachial plexus block. ${K8(816)}</li>
    <li><b>Sympathetic blockade.</b> It preserves blood flow to the limb in severe trauma. Continuous epidural block is effective in vascular insufficiency due to Kawasaki disease, accidental intra-arterial injection of an anaesthetic agent, penile block with adrenaline, and severe frostbite. Axillary and stellate ganglion blocks have treated acute vascular insufficiency of the upper limb. ${K8(816)}</li>
  </ul>

  <div class="note plain"><b>Atlas note.</b> The 60-minute figure in the book gives no assurance for cardiopulmonary bypass (CPB). If CPB with high-dose anticoagulation is planned, neuraxial anaesthesia is not recommended. ${K8(815)}</div>
  <div class="note plain"><b>Atlas note.</b> The book regards the fever accompanying a sickle cell crisis as unrelated to bacteraemia. Fever may be the only sign of infection and bacteraemia must be excluded. ${K8(816)}</div>

  <h3>How suitable is each technique?</h3>
  ${tablo(`Ease and benefit–risk ratio (more + signs indicate a better rating) ${K8(816)}`, ['Technique', 'Ease', 'Benefit–risk', 'Ultrasound feasibility', 'Catheter'], [
    ['Central'],
    ['Spinal', '+/++', '+++', 'Low', 'No'],
    ['Caudal', '+++', '++++', 'Easy', 'Rarely'],
    ['Lumbar epidural', '+++', '+++', 'Difficult', 'Yes'],
    ['Thoracic epidural', '+++', '+++', 'Difficult', 'Yes'],
    ['Sacral epidural', '++', '++', 'Difficult', 'Yes'],
    ['Cervical epidural', 'Avoid', 'Very low', 'Avoid', 'Avoid'],
    ['Limb'],
    ['Interscalene', '++', '++', 'Low', 'Rarely'],
    ['Parascalene', '+++', '++++', 'Low', 'Yes'],
    ['Subclavicular', '+++', '+++', 'Low', 'Yes'],
    ['Axillary', '++++', '++++', 'Easy', 'Rarely'],
    ['Psoas compartment', '+++', '++', 'Difficult', 'Rarely'],
    ['Femoral', '+++', '++++', 'Easy', 'Yes'],
    ['Proximal sciatic', '++/+++', '+++', 'Low', 'Yes'],
    ['Subgluteal sciatic', '+++', '++++', 'Easy', 'Yes'],
    ['Popliteal sciatic', '+++', '++++', 'Easy', 'Yes'],
    ['Distal', '++/+++', '+++', 'None', 'No (except the tibial nerve at the ankle)'],
    ['Trunk'],
    ['Intercostal', '++', '+', 'None', 'Rarely'],
    ['Intrapleural', '++++', '0/+', 'None', 'Yes'],
    ['Thoracic paravertebral', '++', '+', 'Difficult', 'Yes'],
    ['Rectus sheath', '++++', '+++', 'Easy', 'No'],
    ['Ilioinguinal–iliohypogastric', '++++', '+++', 'Easy', 'Rarely'],
    ['Transversus abdominis plane (TAP)', '++++', '+++', 'Easy', 'Rarely'],
    ['Penile', '++++', '++++', 'Low', 'No'],
    ['Pudendal', '+++', '+++', 'Difficult', 'No'],
    ['Face'],
    ['Superficial trigeminal', '++++', '++++', 'Low', 'No'],
    ['Suprazygomatic maxillary', '+++', '+++', 'Low', 'Rarely'],
    ['Mandibular', '+++', '+++', 'Difficult', 'No'],
    ['Other'],
    ['Bier (IV regional)', '++/+++', '+', 'None', 'No'],
    ['Wound infiltration', '++++', '+++', 'None', 'Yes'],
    ['Topical', '++++', '++++ (skin)', 'None', 'No']
  ])}
  <p>Ultrasound guidance has largely replaced localisation using anatomical landmarks and nerve stimulation. It shows the nerve, the space and the spread of the drug; it can increase block safety. In peripheral block it can reduce the number of needle passes and the dose of local anaesthetic, and can prolong sensory block. ${K8(808)}</p>
  <p>Peripheral blocks and catheters are becoming increasingly common in children. Catheters support early ambulation, home management and rehabilitation. Regional techniques also feature in paediatric enhanced recovery after surgery (ERAS) protocols; they have been adapted even for the low-birth-weight neonate. Large databases from Europe and North America support wide acceptance and the safety of peripheral blocks. ${K8(808)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36a-p1">
  <h2>Part I · MTF (Multiple True–False) practice</h2>
  <p class="intro">Three questions on anatomy, pharmacokinetics, additives and indications; assess each statement separately.</p>
  <div data-viz="mtf" data-q="kl36a-1"></div>
  <div data-viz="mtf" data-q="kl36a-2"></div>
  <div data-viz="mtf" data-q="kl36a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl36a-p2">
  <h2>Part II · SOE 3 · Clinical anaesthesia</h2>
  <div class="card soe-soru">
    <h3>Opening question</h3>
    <p>An infant born at 34 weeks, now 14 weeks old (postconceptional age 48 weeks) and weighing 4 kg, is to have an inguinal hernia repair. The surgeon suggests a caudal block. Describe the place of regional anaesthesia in this infant, the anatomy, the pharmacokinetics of the local anaesthetic and your choice of additive.</p>
  </div>
  <h3>Answer outline</h3>
  <ol class="iskelet">
    <li><b>Indication.</b> Former preterm infant with a postconceptional age of &lt; 60 weeks: there is a risk of severe postoperative apnoea. A regional technique is considered as an alternative to general anaesthesia. ${K8(815)}</li>
    <li><b>Anatomy.</b> According to K8, at birth the conus lies at L3 or L4 and the tip of the dural sac at S3 or S4. These levels change with growth. I avoid epidural approaches above L3 and check for CSF leakage during the caudal block. I use a short needle with a short bevel and do not force it if I encounter resistance. ${K8('808–810')}</li>
    <li><b>Block characteristics.</b> Because myelin is thin, a dilute solution is enough; onset is fast and duration short. Fluid fat and leakage along the roots increase the epidural volume requirement. ${K8('809–810')}</li>
    <li><b>Free drug.</b> AGP is 0.2–0.3 g/L at birth. In the first months AGP and HSA are low and the free fraction is increased. I reduce the maximum amino-amide dose. ${K8(811)}</li>
    <li><b>Peak and monitoring.</b> T<sub>max</sub> is about 30 minutes with bupivacaine and up to 2 hours with ropivacaine. When the child leaves recovery, the ropivacaine peak may not have passed. ${K8(811)}</li>
    <li><b>Accumulation.</b> Clearance is low and the half-life long. For bupivacaine, levobupivacaine or ropivacaine I reduce the second epidural dose to one third (no earlier than 45 minutes) or half (at 90 minutes). If an infusion is needed I do not exceed 0.2 mg/kg/h as bupivacaine equivalent; I prefer levobupivacaine or ropivacaine. ${K8('812–813')}</li>
    <li><b>Additive.</b> I avoid clonidine in the first 6 months. I may consider adrenaline at 1/400 000. I discuss the risk of respiratory depression with opioids. ${K8(814)}</li>
  </ol>
  <div class="note"><b>Draw/Explain.</b> Draw two sagittal views of the spine side by side: in the neonate conus L3–L4, dura S3–S4; in the adult L1 and S2. Below, put concentration–time axes and mark the peaks of bupivacaine (30 min) and of ropivacaine in the infant (up to 2 hours). ${K8('808, 811')}</div>
  <div class="note plain"><b>Possible follow-up questions.</b> (1) How is bupivacaine metabolised despite CYP3A4 deficiency? ${K8(813)} (2) How do red cells in the neonate change C<sub>max</sub> and the half-life? ${K8(811)} (3) Why does a right-to-left shunt increase the risk with local anaesthetics? ${K8(812)} (4) How do you distinguish the respiratory depression due to fentanyl from that due to morphine? ${K8(814)} (5) Why do you avoid fluid preloading before a central block? ${K8(814)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36a-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>According to K8 the conus is at L3–L4 and the dura at S3–S4 at birth; by the end of year 1 they are at L1 and S2. ${K8(808)}</li>
    <li>Thin myelin: dilute drug, fast onset, short duration. Fluid fat: good caudal spread up to 6–7 years, epidural volume up to 1.25 mL/kg. ${K8('809–810')}</li>
    <li>AGP is 0.2–0.3 g/L at birth and does not reach adult levels before 1 year; free drug rises, so the amino-amide dose is reduced. ${K8(811)}</li>
    <li>T<sub>max</sub>: bupivacaine about 30 minutes; ropivacaine in the infant up to 2 hours. ${K8(811)}</li>
    <li>Maximum infusion rates in bupivacaine equivalents are 0.2 and 0.25 mg/kg/h for infants under 4 months and older infants, respectively. ${K8(812)}</li>
    <li>Bupivacaine is metabolised by CYP3A7 in the infant; CYP1A2, needed for ropivacaine and levobupivacaine, is not fully functional before the third year. ${K8(813)}</li>
    <li>In adult volunteers the toxicity threshold for unbound drug is 0.3 for bupivacaine and 0.6 for levobupivacaine and ropivacaine (µg/mL). ${K8(814)}</li>
    <li>Clonidine is avoided in the first 6 months. Consider regional anaesthesia for hernia repair in a former preterm infant with a postconceptional age of less than 60 weeks. ${K8('814–815')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="36a"></div>
  <nav class="ders-gec" aria-label="Between lessons">
    <a href="#/dersler/klinik/35b">← Emergency echocardiography (Rescue Echo), perioperative FoCUS and fluid responsiveness</a>
    <a href="#/dersler/klinik/36b">Next: Safety of paediatric regional anaesthesia, contraindications, LAST, equipment/maximum doses and ultrasound principles →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Clinical anaesthesia', onermeler: onermeler.map(([t, d, n]) => ({ t, d, n })) };
  }

  VERI.sorular['kl36a-1'] = soru(1, 'Which of the following are true about the anatomical and developmental features affecting regional anaesthesia in the infant?', 'K8 C2 B76 · Anatomy and development', [
    ['According to K8 the conus medullaris of a term neonate ends at the L1 level.', false, 'False. At birth it is at L3 or L4; L1 is the adult level and is reached by the end of the first year [[K8 C2 s. 808]].'],
    ['In the infant Tuffier’s line crosses the spine at the L5 level or lower.', true, 'True. The iliac crests ossify and grow late; the line passes through the L5–S1 space instead of L4–L5 [[K8 C2 s. 810]].'],
    ['Myelination is complete by the end of the first year.', false, 'False. It begins in the fetal period and is not complete before 12 years of age [[K8 C2 s. 809]].'],
    ['Preloading children with saline before central block is recommended.', false, 'False. Up to at least 8 years there is almost no haemodynamic effect; preloading with saline is not recommended in the child [[K8 C2 s. 814]].'],
    ['Identifying the sacral hiatus becomes harder after 6–8 years.', true, 'True. The hiatus becomes relatively smaller with age and caudal blocks fail more often [[K8 C2 s. 810]].']
  ]);

  VERI.sorular['kl36a-2'] = soru(2, 'Which of the following are true about local anaesthetic pharmacokinetics in the neonate and infant?', 'K8 C2 B76 · Pharmacokinetics', [
    ['The plasma concentration of α₁-acid glycoprotein is about 0.2–0.3 g/L at birth.', true, 'True. The adult level is 0.7–1.0 g/L and is not reached before 1 year [[K8 C2 s. 811]].'],
    ['In the neonate, retention of the drug in red cells raises the peak concentration after a single dose.', false, 'False. Retention lowers the peak; secondary release, however, prolongs the half-life [[K8 C2 s. 811]].'],
    ['In infants, plasma ropivacaine concentrations may take up to 2 hours to peak after caudal injection.', true, 'True. Ropivacaine is the exception; with bupivacaine the time is about 30 minutes irrespective of age [[K8 C2 s. 811]].'],
    ['Fetal CYP3A7 largely compensates for the CYP3A4 deficiency in bupivacaine metabolism in the infant.', true, 'True. CYP3A7 is very active and metabolises bupivacaine almost as effectively as CYP3A4 [[K8 C2 s. 813]].'],
    ['In an infant younger than four months, epidural bupivacaine infusion can be increased up to 0.4 mg/kg/h.', false, 'False. At this age the upper limit is 0.2 mg/kg/h, and toxicity can develop even at this rate [[K8 C2 s. 812]].']
  ]);

  VERI.sorular['kl36a-3'] = soru(3, 'Which of the following are true about additives, toxicity and indications in regional anaesthesia in children?', 'K8 C2 B76 · Additives, toxicity, indications', [
    ['Given at an appropriate dose, clonidine is a recommended additive for a caudal block in a 3-month-old infant.', false, 'False. In the neonate its clearance is about one third of the adult’s, and respiratory depression has been reported in young infants; it should be avoided in the first 6 months [[K8 C2 s. 814]].'],
    ['According to K8 Table 76.4, the recommended dose of epidural morphine is 30 µg/kg and the maximum dose is 50 µg/kg.', true, 'True. Their intrathecal equivalents are 10 and 20 µg/kg [[K8 C2 s. 814]].'],
    ['The toxicity threshold defined for unbound bupivacaine is lower than that of levobupivacaine.', true, 'True. In adult volunteers the toxicity threshold for unbound drug is 0.3 for bupivacaine and 0.6 for levobupivacaine and ropivacaine (µg/mL) [[K8 C2 s. 814]].'],
    ['In a child with a right-to-left shunt, systemic toxicity can develop even with a small dose of local anaesthetic.', true, 'True. When the pulmonary circulation is bypassed, the arterial concentration rises considerably [[K8 C2 s. 812]].'],
    ['Continuous epidural blockade was found effective in vascular insufficiency due to penile block with adrenaline-containing local anaesthetic.', true, 'True. Kawasaki disease, accidental intra-arterial injection and severe frostbite are in the same indication group [[K8 C2 s. 816]].']
  ]);
})();
