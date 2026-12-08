/* Fizyoloji Bölüm 6 · Üst hava yolları (K1 s. 21–23). Ders sayfası ve soruları.
   Metinler bu atlas için yazılmıştır; kitaptan cümle, tablo ya da şekil kopyalanmaz. Her bilgi [[K1 s. n]] ile İngilizce özgün sayfaya bağlanır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz06-1'] = {
  no: 1, kok: 'On the structure and functions of the upper airway:', kagit: 'Paper A · physiology, Chapter 6', kaynak: '[[K1 s. 21]]',
  onermeler: [
    { t: 'The pharynx consists of the nasopharynx, oropharynx and laryngopharynx.', d: true, n: 'True. In the book\'s definition, the upper airway includes the nose, nasal cavity and paranasal sinuses, the mouth, and the pharynx with its three parts. [[K1 s. 21]]' },
    { t: 'The nasal hairs are the main mechanism for trapping fine particles in inspired air.', d: false, n: 'False. The nasal hairs filter large particles; finer particles are trapped by the thin layer of mucus on the epithelium in the posterior nasal cavity. [[K1 s. 21]]' },
    { t: 'Particles caught in mucus in the nasal cavity are carried by cilia to the pharynx and swallowed.', d: true, n: 'True. Cilia move the mucus towards the pharynx, where it is swallowed. [[K1 s. 21]]' },
    { t: 'The paranasal sinuses increase the weight of the skull.', d: false, n: 'False. The air-filled sinuses reduce the weight of the skull and act like a "crumple zone", protecting intracranial structures. Their exact functions are debated. [[K1 s. 21]]' },
    { t: 'The pharyngeal constrictor muscles contract during swallowing to propel food into the oesophagus.', d: true, n: 'True. The inferior, middle and superior constrictors contract in swallowing; it is the dilator muscles that keep the pharynx open for breathing. [[K1 s. 21]]' },
  ],
};
VERI.sorular['fiz06-2'] = {
  no: 2, kok: 'On pharyngeal patency, sleep and OSA:', kagit: 'Paper A · physiology, Chapter 6', kaynak: '[[K1 s. 21–22]]',
  onermeler: [
    { t: 'The activity of muscles that affect the position of the hyoid bone, such as geniohyoid, decreases during inspiration.', d: false, n: 'False. These muscles show phasic activity: their activity increases during inspiration, stiffening and widening the airway and opposing the effect of negative pressure. [[K1 s. 21]]' },
    { t: 'The pharynx is prone to collapse during inspiration because it largely lacks cartilaginous support.', d: true, n: 'True. In the large airways cartilage support prevents collapse; the pharynx is largely unsupported and tends to collapse under the negative pressure of inspiration. [[K1 s. 21]]' },
    { t: 'Snoring is the sound produced during complete obstruction of the pharynx.', d: false, n: 'False. Snoring is produced by turbulent flow in partial obstruction and affects about 30% of the population; complete obstruction occurs in OSA. [[K1 s. 22]]' },
    { t: 'During an apnoea in OSA, airflow stops while the respiratory effort of the diaphragm continues.', d: true, n: 'True. Because the pharynx collapses, there is no airflow even though diaphragmatic effort continues; an apnoea typically lasts 20–40 seconds. [[K1 s. 22]]' },
    { t: 'Abdominal obesity increases FRC and therefore lessens hypoxaemia during apnoea.', d: false, n: 'False. Abdominal obesity reduces FRC and worsens the hypoxaemia that develops during apnoeas. [[K1 s. 22]]' },
  ],
};
VERI.sorular['fiz06-3'] = {
  no: 3, kok: 'Regarding perioperative management of patients with OSA and the use of HFNO:', kagit: 'Paper A · physiology, Chapter 6', kaynak: '[[K1 s. 22–23]]',
  onermeler: [
    { t: 'In terms of airway security and aspiration risk, a laryngeal mask is preferred to an endotracheal tube.', d: false, n: 'False. An endotracheal tube is preferred: the airway is more secure and the aspiration risk is lower. Because of the raised intra-abdominal pressure in obesity, gastro-oesophageal reflux is common in these patients. [[K1 s. 22]]' },
    { t: 'Sedative premedication should be avoided.', d: true, n: 'True. Anaesthetic and sedative agents other than ketamine reduce central respiratory drive and pharyngeal muscle tone, causing upper airway obstruction; regional or local techniques are chosen where possible. [[K1 s. 22]]' },
    { t: 'In the STOP-BANG questionnaire, being over 50 years of age and a neck circumference greater than 40 cm each score a point.', d: true, n: 'True. The eight scoring items are: loud snoring, daytime sleepiness, observed apnoea, hypertension, raised body mass index, age >50, neck circumference >40 cm and male sex. [[K1 s. 22]]' },
    { t: 'HFNO generates a positive pressure of about +3 to +7 cmH₂O, depending on whether the mouth is open or closed.', d: true, n: 'True. This positive end-expiratory pressure opens the alveoli and reduces upper airway collapse. [[K1 s. 23]]' },
    { t: 'A non-rebreathing mask delivers an inspired O₂ concentration close to 100%, because no ambient air is entrained.', d: false, n: 'False. Because ambient air is entrained, the highest inspired O₂ concentration achievable with a non-rebreathing mask is 60–80%. In a tachypnoeic patient, a peak inspiratory flow exceeding the O₂ flow into the mask magnifies this problem. [[K1 s. 23]]' },
  ],
};

const D6_NAV = [['d06-yapi', 'Structures and functions'], ['d06-aciklik', 'Pharynx and sleep'], ['d06-osa', 'OSA'], ['d06-anestezi', 'OSA and anaesthesia'], ['d06-hfno', 'HFNO'], ['d06-p1', 'Part I'], ['d06-p2', 'Part II'], ['d06-ozet', 'Summary']];

SAYFALAR['dersler/fizyoloji/06'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 2 · Respiratory physiology · Chapter 6', baslik: 'Upper airways',
  lede: 'The airway above the larynx is more than a tube: it filters, warms and humidifies the air. The largely unsupported pharynx is held open by muscles with every breath; the failure of this balance in sleep and anaesthesia underlies OSA and perioperative airway obstruction. [[K1 s. 21–23]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D6_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d06-yapi">
  <h2>Upper airway: structures and functions</h2>
  <p class="intro">The extrathoracic airway above the larynx conducts air to the lower airway; it filters, warms and humidifies inspired air and detects odours. [[K1 s. 21]]</p>
  <div class="viz"><div data-viz="f06_yol"></div></div>
  <div class="blk-body">
    <p>The diagram shows three parts: the <b>nose</b>, nasal cavity and paranasal sinuses; the <b>mouth</b>; and the <b>pharynx</b>, made up of the nasopharynx, oropharynx and laryngopharynx. The steps follow the path of the air: hairs trap large particles, the thin layer of mucus in the posterior nasal cavity traps small particles; cilia carry the mucus to the pharynx, where it is swallowed. [[K1 s. 21]]</p>
    <p>The superior, middle and inferior <b>conchae</b> direct air over warm, moist mucosa, which aids humidification. The function of the four air-filled <b>paranasal sinuses</b> is debated: they lighten the skull and, like a "crumple zone", protect the intracranial contents; they may also play a role in humidification, immune defence and voice resonance. The <b>olfactory receptors</b> lie in the posterior nasal cavity; because of this proximity, a noxious gas is detected by a short, rapid inspiration (sniffing) before it is drawn into the lungs. They also contribute greatly to taste. [[K1 s. 21]]</p>
    <p>The pharynx conducts air and contributes to phonation and swallowing. Its muscles fall into two groups. The inferior, middle and superior <b>constrictors</b> push the bolus into the oesophagus in swallowing; the <b>dilators</b> keep the pharynx open for breathing. [[K1 s. 21]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d06-aciklik">
  <h2>Pharynx: open when awake, narrow in sleep</h2>
  <p class="intro">The pharynx largely lacks cartilage support; only muscles hold it open against the negative pressure of inspiration. [[K1 s. 21]]</p>
  <div class="viz"><div data-viz="f06_farinks"></div></div>
  <div class="blk-body">
    <p>When the diaphragm contracts, intrathoracic volume increases and airway pressure becomes negative (Chapter 7). Cartilage rings protect the trachea; the pharynx, however, tends to collapse inwards. Three muscle groups oppose this: [[K1 s. 21]]</p>
    <ul>
      <li><b>Genioglossus</b>, the main dilator: pulls the tongue forwards, away from the posterior pharyngeal wall.</li>
      <li><b>Palatal muscles</b>: adjust the stiffness and position of the palate, tongue and pharynx, and the shape of the uvula.</li>
      <li><b>Hyoid muscles</b> (e.g. geniohyoid): work phasically, i.e. their activity increases during inspiration; they stiffen and widen the airway. [[K1 s. 21]]</li>
    </ul>
    <p>During wakefulness, pharyngeal patency is tightly controlled: the airway stays open even if intrathoracic pressure falls to −60 cmH₂O. In sleep, dilator tone falls markedly and the diameter shrinks; the book attributes the greatest loss to the most restful stage, NREM stage 3. [[K1 s. 21–22]]</p>
    <p>In most people the pharynx also stays open in sleep. In a susceptible person, <b>partial</b> obstruction causes <b>snoring</b> through turbulent flow (about 30% of the population, plus their bed partners); <b>complete</b> obstruction is <b>OSA</b>. See it in the model with the "Susceptible person asleep" button. [[K1 s. 22]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> In sleep physiology, the stage in which dilator tone is lowest is REM sleep, not NREM 3; in OSA, apnoeas are longer and desaturation deeper in REM. If asked which stage has the lowest dilator tone, choose REM sleep.</div>
</section>

<section class="wrap blk ders-sec" id="d06-osa">
  <h2>Obstructive sleep apnoea (OSA)</h2>
  <p class="intro">OSA is recurrent complete upper airway obstruction in deep sleep: diaphragmatic effort continues but no air flows. [[K1 s. 22]]</p>
  <div class="viz"><div data-viz="f06_osa"></div></div>
  <div class="blk-body">
    <p>Follow the cycle: tone falls and the pharynx closes; during the 20–40-second apnoea, hypoxia and hypercapnia develop. Chemoreceptors (Chapter 22) rouse the person just enough to restore tone; after a brief period of hyperventilation, sleep deepens again and closure recurs. Sleep is fragmented (NREM stage 3 and REM are lost) and hypoxaemia recurs. [[K1 s. 22]]</p>
  </div>
  <div class="tbl-wrap"><table class="tbl">
    <tbody>
      <tr><th>Consequences</th><td><b>Neuropsychiatric:</b> daytime sleepiness, difficulty concentrating, irritability, anxiety, depression. <b>Endocrine:</b> impaired glucose tolerance, dyslipidaemia, raised ACTH and cortisol. <b>Cardiovascular:</b> hypertension, atrial fibrillation, myocardial infarction, stroke. [[K1 s. 22]]</td></tr>
      <tr><th>Prevalence</th><td>About 5–10% in the general population; thought to be much higher in surgical patients. [[K1 s. 22]]</td></tr>
      <tr><th>Risk factors</th><td><b>Anatomical:</b> craniofacial anomalies (Pierre Robin sequence, Down syndrome), tonsillar and adenoid hypertrophy (the main cause in children). <b>Obesity:</b> probably fat around the pharynx; abdominal obesity reduces FRC and worsens hypoxaemia during apnoea. <b>Male sex:</b> probably more fat around the pharynx. [[K1 s. 22]]</td></tr>
      <tr><th>Treatment</th><td>Lifestyle (stopping smoking, reducing alcohol, weight loss), oral devices and nocturnal <b>nCPAP</b> at +5 to +20 cmH₂O. nCPAP most likely keeps the pharynx open like a <b>pneumatic splint</b>; it reduces daytime sleepiness and atrial fibrillation, and improves mood, cognitive function and blood pressure control. [[K1 s. 22]]</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="d06-anestezi">
  <h2>Clinical importance: OSA and anaesthesia</h2>
  <p class="intro">In the patient with OSA, the most serious perioperative danger is upper airway obstruction caused by anaesthetic, sedative and opioid drugs. [[K1 s. 22]]</p>
  <div class="viz"><div data-viz="f06_stopbang"></div></div>
  <div class="blk-body">
    <p>The patient may present with or without a diagnosis. Finding the undiagnosed patient is a priority, because they benefit from a period of nCPAP before surgery; screening is most often done with STOP-BANG. [[K1 s. 22]]</p>
    <p>All anaesthetic and sedative agents except ketamine reduce central respiratory drive and pharyngeal tone. Sedative premedication is therefore avoided and a regional or local technique is chosen where possible. If general anaesthesia is needed: [[K1 s. 22]]</p>
  </div>
  <div class="tbl-wrap"><table class="tbl">
    <tbody>
      <tr><th>Pre-oxygenation</th><td>Key step: in the sitting position (FRC highest) and with CPAP, e.g. a Waters circuit or HFNO. [[K1 s. 22]]</td></tr>
      <tr><th>Airway</th><td>Endotracheal tube rather than laryngeal mask: more secure, lower aspiration risk (reflux is common with the raised intra-abdominal pressure of obesity). OSA and morbid obesity are associated with difficult laryngoscopy; be prepared. [[K1 s. 22]]</td></tr>
      <tr><th>Extubation</th><td>Extubate when the patient is fully awake and residual neuromuscular block has been fully reversed, with the patient in a position that increases FRC (semi-sitting or lateral). [[K1 s. 22–23]]</td></tr>
      <tr><th>Afterwards</th><td>CPAP, preferably with the patient's own device; minimise opioids and the respiratory depression they cause with multimodal analgesia and regional techniques. [[K1 s. 23]]</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="d06-hfno">
  <h2>Clinical importance: high-flow nasal oxygen (HFNO)</h2>
  <p class="intro">HFNO delivers O₂ heated to 37 °C and humidified to saturation, at flows up to 60 L/min and concentrations up to 100%; the flow is tolerated because warming and humidification are no longer left to the nasal mucosa. [[K1 s. 23]]</p>
  <div class="viz"><div data-viz="f06_hfno"></div></div>
  <div class="blk-body">
    <p>In the model, change the device and increase the peak inspiratory flow. Conventional devices deliver cold, dry O₂ at a maximum of 15 L/min: [[K1 s. 23]]</p>
    <ul>
      <li>The mask often fits poorly; skin damage occurs and ambient air is entrained. In a non-rebreathing mask the inspired O₂ is at most 60–80%.</li>
      <li>The peak flow of a tachypnoeic patient exceeds the O₂ flow, so more air is drawn in.</li>
      <li>Dry O₂ produces thick, sticky secretions and impairs mucociliary function.</li>
      <li>A nasal cannula allows eating, drinking and talking and improves compliance; but above 4 L/min the warming and humidifying capacity of the nose is exceeded and it is not tolerated. [[K1 s. 23]]</li>
    </ul>
    <p>The three benefits of HFNO: a positive end-expiratory pressure of <b>+3 to +7 cmH₂O</b> depending on whether the mouth is open or closed (opens alveoli, reduces upper airway collapse); <b>pharyngeal dead space washout</b> (CO₂ is cleared from the upper airway, so a greater fraction of minute ventilation contributes to gas exchange); and a <b>reduced metabolic cost of breathing</b> in the tachypnoeic patient, since the burden of warming and humidifying the gas is removed. [[K1 s. 23]]</p>
    <p>It is increasingly used on the ward and in intensive care in acute hypoxaemic respiratory failure. Its perioperative roles: <b>pre-oxygenation</b> (denitrogenation and an O₂ reservoir in the upper airway during laryngoscopy; especially useful when FRC is reduced in patients with obesity, obstetric patients and those with an acute abdomen), <b>intra-operative oxygenation</b> in sedation and tubeless airway surgery, and <b>at extubation</b> to recruit alveoli and prevent postoperative upper airway collapse. [[K1 s. 23]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d06-p1">
  <h2>In Part I</h2>
  <p class="intro">The topics most likely to be tested in MTF questions from this chapter are: the components of the upper airway and the functions of the nose, why the pharynx collapses and which muscles hold it open, what changes in sleep, the OSA cycle and its risk factors, the STOP-BANG items, the principles of anaesthesia in the patient with OSA, and the benefits of HFNO. The questions below were written for this atlas; the explanation of each statement is tied to its page in the book.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz06-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz06-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz06-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d06-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"What happens to the upper airway during sleep? Describe obstructive sleep apnoea. How would you plan anaesthesia for a patient with OSA?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opener. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Anatomy.</b> Above the larynx: nose, nasal cavity and sinuses, mouth, pharynx (naso-, oro-, laryngopharynx). The large airways are supported by cartilage; the pharynx is largely unsupported. [[K1 s. 21]]</li>
    <li><b>Patency when awake.</b> Negative pressure in inspiration pulls the pharynx inwards; genioglossus, the palatal muscles and the phasically active hyoid muscles oppose it. During wakefulness, the pharynx stays open even if intrathoracic pressure falls to −60 cmH₂O. [[K1 s. 21]]</li>
    <li><b>In sleep.</b> Dilator tone falls markedly and the diameter shrinks. In most people patency is maintained; in a susceptible person partial obstruction causes snoring (affecting about 30% of the population), and complete obstruction leads to OSA. [[K1 s. 21–22]]</li>
    <li><b>OSA, with a drawing.</b> Loss of tone, closure, effort continues but no flow, 20–40 s apnoea, hypoxia and hypercapnia, arousal via chemoreceptors, brief hyperventilation, back to sleep. Consequences: neuropsychiatric, endocrine, cardiovascular. Prevalence 5–10%; risk factors anatomy, obesity, male sex. [[K1 s. 22]]</li>
    <li><b>Preoperatively.</b> Screen with STOP-BANG; nCPAP before surgery if diagnosed. Avoid sedative premedication; regional or local technique where possible. [[K1 s. 22]]</li>
    <li><b>Induction and airway.</b> Pre-oxygenate sitting up, with CPAP or HFNO; endotracheal tube rather than laryngeal mask (reflux, aspiration); prepare for difficult laryngoscopy. [[K1 s. 22]]</li>
    <li><b>Extubation and afterwards.</b> Block fully reversed, semi-sitting or lateral position, fully awake. Postoperative CPAP with the patient's own device; opioid-sparing with multimodal analgesia and regional techniques. [[K1 s. 22–23]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Here the most productive drawing is the OSA cycle: sleep, loss of tone, closure, hypoxia and hypercapnia, chemoreceptors, arousal, brief hyperventilation and back to sleep. Beside it, add the pharynx as a balance of two forces: negative pressure pulling inwards, dilators pulling outwards.</div>
    <div class="note plain"><b>Likely follow-up questions.</b> Why does the pharynx collapse when the trachea does not? How does nCPAP work and what pressures are used? Why is HFNO especially useful for pre-oxygenating a patient with reduced FRC? What is different about ketamine? What is the main cause of OSA in children? All the answers are above. [[K1 s. 21–23]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d06-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The upper airway lies above the larynx: nose, nasal cavity and paranasal sinuses, mouth, pharynx (naso-, oro-, laryngopharynx). [[K1 s. 21]]</li>
    <li>Nasal hairs filter large particles; the conchae direct air over warm, moist mucosa; mucus traps small particles and cilia carry it to the pharynx; olfactory receptors give early warning of noxious gases by smell. [[K1 s. 21]]</li>
    <li>The pharynx is largely unsupported. Genioglossus, the palatal muscles and the phasically active hyoid muscles hold it open against the negative pressure of inspiration; during wakefulness, it stays open even if intrathoracic pressure falls to −60 cmH₂O. [[K1 s. 21]]</li>
    <li>In sleep dilator tone falls markedly; in susceptible people partial obstruction causes snoring (about 30% of the population) and complete obstruction causes OSA. [[K1 s. 21–22]]</li>
    <li>In OSA flow stops while effort continues; the cycle of a 20–40-second apnoea, hypoxia and hypercapnia, and arousal via chemoreceptors repeats. Consequences are neuropsychiatric, endocrine and cardiovascular; it affects 5–10% of the population. [[K1 s. 22]]</li>
    <li>Risk factors: craniofacial anomalies, tonsillar and adenoid hypertrophy (the main cause in children), obesity, male sex. Treatment: lifestyle, oral devices, nCPAP at +5 to +20 cmH₂O. [[K1 s. 22]]</li>
    <li>In anaesthesia: screening with STOP-BANG and preoperative nCPAP; avoid sedative premedication, use regional technique; pre-oxygenation sitting with CPAP, endotracheal tube, fully awake extubation, postoperative CPAP, opioid-sparing. [[K1 s. 22–23]]</li>
    <li>HFNO: O₂ heated to 37 °C and humidified to saturation; flow up to 60 L/min, O₂ up to 100%; +3 to +7 cmH₂O pressure, pharyngeal dead space washout, reduced metabolic cost of breathing. [[K1 s. 23]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="6"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/05">← Chapter 5 · Enzymes</a>
    <a href="#/dersler/fizyoloji/07">Next: Chapter 7 · Lower airways →</a>
  </nav>
</section>`,
};
