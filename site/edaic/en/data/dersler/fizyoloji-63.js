/* Fizyoloji Bölüm 63 · Mide ve kusma (K1 İngilizce baskı s. 283–288).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz63-1'] = {
  no: 1, kok: 'Regarding gastric secretions:', kagit: 'Paper A · physiology, Chapter 63', kaynak: '[[K1 s. 283–284]]',
  onermeler: [
    { t: 'Parietal cells can secrete HCl at concentrations of up to 150 mmol/L (about pH 0.8).', d: true, n: 'True. The stomach secretes about 2 L of fluid in total per day. [[K1 s. 283]]' },
    { t: 'Gastrin is the most potent direct stimulant of the parietal cell.', d: false, n: 'False. The most important stimulant is histamine acting on the H2 receptor; gastrin is the weakest direct stimulant and acts mainly by stimulating ECL cells to release histamine. [[K1 s. 283]]' },
    { t: 'Pepsinogen is secreted by chief cells and is converted to pepsin in the acidic environment of the stomach.', d: true, n: 'True. Pepsin is a peptidase that starts protein breakdown; pepsinogen secretion is stimulated by gastrin and the vagus. [[K1 s. 283]]' },
    { t: 'As gastric acidity increases, somatostatin released from δ cells suppresses gastrin release from G cells.', d: true, n: 'True. Gastrin secretion is controlled by this negative feedback. [[K1 s. 283]]' },
    { t: 'At the low pH of the stomach, intrinsic factor binds vitamin B12 more tightly than haptocorrin does.', d: false, n: 'False. At low pH the affinity of IF for B12 is low; in the stomach haptocorrin binds B12. IF binds B12 tightly in the duodenum, where the pH is higher. [[K1 s. 283]]' },
  ],
};
VERI.sorular['fiz63-2'] = {
  no: 2, kok: 'Regarding the parietal cell and neutralisation of gastric acid:', kagit: 'Paper A · physiology, Chapter 63', kaynak: '[[K1 s. 284–285]]',
  onermeler: [
    { t: 'Histamine acts by increasing the intracellular Ca²⁺ concentration in the parietal cell.', d: false, n: 'False. Histamine increases intracellular cAMP via the H2 receptor. [[K1 s. 284]]' },
    { t: 'The H⁺/K⁺-ATPase actively pumps H⁺ into the secretory canaliculi in exchange for K⁺.', d: true, n: 'True. This pump is known as the "proton pump"; K⁺ leaks back into the canaliculus through a channel. [[K1 s. 284–285]]' },
    { t: 'In a patient given an H2 receptor antagonist, some acid secretion continues.', d: true, n: 'True. Gastrin and ACh also stimulate the parietal cell directly, so secretion does not stop completely. [[K1 s. 285]]' },
    { t: 'Particulate antacids do not cause lung injury when aspirated, because they raise the gastric pH.', d: false, n: 'False. The aluminium, magnesium and calcium salts formed are not absorbed and form particles; even though the pH is high, their aspiration causes lung injury. [[K1 s. 285]]' },
    { t: 'Proton pump inhibitors irreversibly inhibit the final common pathway of acid secretion.', d: true, n: 'True. They raise gastric pH more effectively than H2 antagonists; with long-term use the risk of C. difficile infection, osteoporosis, B12 deficiency and iron deficiency anaemia increases. [[K1 s. 285]]' },
  ],
};
VERI.sorular['fiz63-3'] = {
  no: 3, kok: 'Regarding gastric emptying and vomiting:', kagit: 'Paper A · physiology, Chapter 63', kaynak: '[[K1 s. 286–288]]',
  onermeler: [
    { t: 'Fat in the duodenum accelerates gastric emptying by reducing pyloric tone via CCK.', d: false, n: 'False. CCK increases pyloric tone and slows emptying; this gives the small intestine time to digest the lipids that have entered it. [[K1 s. 286]]' },
    { t: 'Clear liquids empty from the stomach without a lag phase, following an exponential time course.', d: true, n: 'True. Solids empty approximately linearly after a lag of 20–30 minutes. [[K1 s. 286]]' },
    { t: 'Late dumping syndrome appears 1–3 hours after a meal with hypoglycaemia.', d: true, n: 'True. Rapid carbohydrate absorption causes a large insulin release; blood glucose falls rapidly, while insulin levels take longer to fall. [[K1 s. 286]]' },
    { t: 'The chemoreceptor trigger zone lies inside the blood–brain barrier, on the floor of the fourth ventricle.', d: false, n: 'False. Its location on the floor of the fourth ventricle (area postrema) is correct, but it lies outside the blood–brain barrier; therefore antiemetics do not need to cross the barrier. [[K1 s. 287]]' },
    { t: 'During the retching phase, the respiratory and abdominal muscles contract rhythmically against an open glottis.', d: false, n: 'False. After a deep inspiration the glottis closes; the contractions are against a closed glottis, which protects the trachea from aspiration. [[K1 s. 288]]' },
  ],
};

const D63_NAV = [
  ['d63-islev', 'Functions and secretions'], ['d63-b12', 'Intrinsic factor and B12'], ['d63-pariyetal', 'Parietal cell'], ['d63-notr', 'Acid neutralisation'],
  ['d63-evre', 'Phases of secretion'], ['d63-bosalma', 'Control of emptying'], ['d63-aclik', 'Emptying time and fasting'],
  ['d63-merkez', 'Vomiting centre'], ['d63-kusma', 'Phases of vomiting'], ['d63-ponv', 'PONV and antiemetics'],
  ['d63-p1', 'Part I'], ['d63-p2', 'Part II'], ['d63-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/63'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 5 · Chapter 63', baslik: 'Stomach and vomiting',
  lede: 'The stomach stores food, starts digestion with acid and enzymes, and empties at a rate the duodenum can handle; vomiting is the reverse of this pathway, regulated by the brainstem. For the anaesthetist, both raise concerns about aspiration. [[K1 s. 283–288]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D63_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d63-islev">
  <h2>Functions of the stomach and its five secretions</h2>
  <p class="intro">The stomach temporarily stores a large meal, mixes it, starts digestion and secretes about 2 L of gastric juice per day; separate cells of the gastric gland make the five important components of this fluid. [[K1 s. 283]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cells of the gastric gland and the gastrin cycle</h3></div>
    <div data-viz="f63_bez"></div>
    <p class="viz-cap" aria-live="polite"><b>Parietal cell.</b> Secretes HCl and intrinsic factor. Its stimulants are histamine (H2), the vagus (ACh) and gastrin. Touch a cell or press "Feedback". [[K1 s. 283]]</p>
    <p class="viz-foot">Schematic gastric gland; the number and position of the cells are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Functions:</b> storing a large meal and releasing it slowly into the small intestine; secreting digestive enzymes; mixing and liquefying food by powerful smooth muscle contraction; secreting acid, which also serves as a defence against swallowed microorganisms; secreting intrinsic factor (IF) for B12 absorption; secreting hormones that control emptying (endocrine). [[K1 s. 283]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:12px"><table class="tbl">
    <thead><tr><th>Secretion</th><th>Cell</th><th>Stimulant</th><th>Function</th></tr></thead>
    <tbody>
      <tr><td><b>HCl</b></td><td>Parietal</td><td>Histamine (H2; most important), vagal ACh (M3), gastrin (weakest direct)</td><td>Up to 150 mmol/L (pH 0.8); defence against microorganisms, activation of pepsinogen</td></tr>
      <tr><td><b>Pepsinogen</b></td><td>Chief</td><td>Gastrin, vagus</td><td>Converted to pepsin in acid; pepsin is the peptidase that starts protein breakdown</td></tr>
      <tr><td><b>Gastrin</b> (peptide hormone)</td><td>G</td><td>Vagus, gastric distension, partially digested protein</td><td>Stimulates HCl secretion both directly and by triggering histamine release from ECL cells; increases pepsinogen secretion and gastric motility</td></tr>
      <tr><td><b>IF</b> (glycopeptide)</td><td>Parietal</td><td>—</td><td>B12 absorption (next section)</td></tr>
      <tr><td><b>Mucus</b> (rich in HCO₃⁻)</td><td>Mucous cell</td><td>—</td><td>Protects the mucosa from luminal acid; lubricates the wall and protects it from the friction of strong peristalsis and mixing</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:8px">Gastrin is controlled by negative feedback: high gastric acidity stimulates δ cells to release somatostatin, and somatostatin suppresses the G cell. [[K1 s. 283]]</p>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book gives gastrin as an example of a digestive enzyme; gastrin is not an enzyme but a peptide hormone. Pepsin, secreted as pepsinogen, is one example of a gastric digestive enzyme.</div>
</section>

<section class="wrap blk ders-sec" id="d63-b12">
  <h2>Intrinsic factor and vitamin B12</h2>
  <p class="intro">IF is the protein that carries B12 to the ileum; but in the acid of the stomach it binds B12 poorly, and haptocorrin takes over this job as far as the duodenum. [[K1 s. 283–284]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The journey of B12 from the stomach to the ileum</h3></div>
    <div data-viz="f63_b12"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Stomach.</b> B12 is freed when animal proteins are broken down. At low pH the affinity of IF for B12 is low; haptocorrin binds and protects the acid-sensitive B12. Press "Next". [[K1 s. 283]]</p>
    <p class="viz-foot">Schematic pathway; the lengths of the segments are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In the duodenum, trypsin digests haptocorrin and B12 is released again; IF, which is resistant to trypsin, binds B12 tightly at the higher pH. Receptors for IF mediate absorption of the IF–B12 complex in the terminal ileum. [[K1 s. 283–284]]</p>
    <p><b>Pernicious anaemia:</b> autoimmune destruction of the parietal cells causes IF deficiency; B12 cannot be absorbed and megaloblastic anaemia develops. [[K1 s. 284]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d63-pariyetal">
  <h2>How does the parietal cell secrete acid?</h2>
  <p class="intro">The parietal cell makes H⁺ and HCO₃⁻ from CO₂ and water; it secretes H⁺ into the lumen via the proton pump and transports HCO₃⁻ into the blood. The net result is HCl in the lumen and NaHCO₃ in the blood. [[K1 s. 284–285]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>HCl production in the parietal cell</h3></div>
    <div data-viz="f63_pariyetal"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · CO₂ enters.</b> CO₂ diffuses from the blood into the parietal cell. Press "Play" or advance the steps one by one; switch the receptors on and off. [[K1 s. 284]]</p>
    <p class="viz-foot">Schematic cell; the secretion-rate indicator is qualitative (the ranking histamine &gt; ACh and gastrin is from the book, the proportions are representative).</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Features of this triangular epithelial cell of the gastric mucosa: proximity to ECL cells, an extensive network of secretory canaliculi, apical H⁺/K⁺-ATPase, carbonic anhydrase (CA) in the cytoplasm, three stimulatory receptors (histamine H2, ACh, gastrin) and one inhibitory receptor (somatostatin). [[K1 s. 284]]</p>
    <p>The main stimulant is histamine, released by the neighbouring ECL cell in response to gastrin or parasympathetic stimulation; it increases intracellular cAMP. Gastrin and ACh also stimulate the cell directly, but more weakly. [[K1 s. 284]]</p>
    <p>At the basolateral membrane, HCO₃⁻ passes into the blood in exchange for Cl⁻; each time acid secretion is stimulated, blood pH rises measurably: the <b>alkaline tide</b>. Cl⁻ leaks into the canaliculus through a Cl⁻ channel, and K⁺ leaks back down its electrochemical gradient through a K⁺ channel. [[K1 s. 284–285]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d63-notr">
  <h2>Clinical importance: neutralising gastric acid</h2>
  <p class="intro">Neutralising acid is the basis of treatment of gastro-oesophageal reflux disease and gastric and duodenal ulcers; it is also done before induction of general anaesthesia in patients at risk of aspiration pneumonia (acute abdomen, pregnancy). [[K1 s. 285]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Where does the drug act?</h3></div>
    <div data-viz="f63_ilac"></div>
    <p class="viz-cap" aria-live="polite"><b>Antacid.</b> An alkaline drug reacts directly with the HCl in the lumen: the acid is neutralised quickly and symptoms resolve promptly. Choose a drug. [[K1 s. 285]]</p>
    <p class="viz-foot">Schematic; the onset and duration bars are qualitative, the book gives no durations.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Group</th><th>Example</th><th>Effect</th><th>Caution</th></tr></thead>
    <tbody>
      <tr><td><b>Particulate antacid</b></td><td>Aluminium hydroxide, magnesium hydroxide, calcium carbonate</td><td>Direct reaction with HCl; fast</td><td>Al, Mg and Ca salts are not absorbed and form particles: even if the pH is high, aspiration causes lung injury</td></tr>
      <tr><td><b>Non-particulate antacid</b></td><td>Sodium citrate</td><td>Same; fast</td><td>Used immediately before caesarean section because of its speed and because it is non-particulate</td></tr>
      <tr><td><b>H2 receptor antagonist</b></td><td>Ranitidine</td><td>Blocks the effect of histamine on the parietal cell; slower than an antacid, much longer acting</td><td>Some acid secretion persists because gastrin and ACh also act directly on parietal cells</td></tr>
      <tr><td><b>Proton pump inhibitor (PPI)</b></td><td>Omeprazole</td><td>Irreversibly inhibits the H⁺/K⁺-ATPase, i.e. the final common pathway; slow, long acting</td><td>Raises pH more effectively than H2 antagonists; with long-term use <i>C. difficile</i> infection, osteoporosis, B12 deficiency, iron deficiency anaemia</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:8px">[[K1 s. 285]]</p>
</section>

<section class="wrap blk ders-sec" id="d63-evre">
  <h2>The three phases of gastric secretion</h2>
  <p class="intro">Gastric acid secretion begins before a meal, peaks when the stomach fills and is inhibited when chyme enters the duodenum: the cephalic, gastric and intestinal phases. [[K1 s. 285]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Three phases of gastric acid secretion in response to a meal</h3></div>
    <div data-viz="f63_evre"></div>
    <p class="viz-cap" aria-live="polite"><b>Cephalic phase.</b> Anticipating, smelling or seeing food stimulates the vagus: HCl, gastrin and pepsinogen are secreted. This phase accounts for about 30% of the gastric acid secreted in response to a meal. Follow the phases in order. [[K1 s. 285]]</p>
    <p class="viz-foot">The 30% and 60% figures are from the book; in the intestinal phase acid production is not increased but suppressed.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Gastric phase</b> (about 60% of the acid): distension makes the G cell release gastrin; gastrin stimulates the release of pepsinogen from chief cells, histamine from ECL cells and HCl from parietal cells. [[K1 s. 285]]</p>
    <p><b>Intestinal phase:</b> when acidic chyme enters the duodenum, the duodenal mucosa releases secretin. Secretin makes pancreatic duct cells secrete HCO₃⁻, raising the pH of the chyme (<a href="#/dersler/fizyoloji/64">Chapter 64</a>), and suppresses gastrin release from the G cell, reducing acid. [[K1 s. 285]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d63-bosalma">
  <h2>Control of gastric emptying</h2>
  <p class="intro">The stomach delivers chyme to the duodenum slowly and gradually; the rate is determined by the properties of the chyme, but the main control is exerted by the duodenum: it accepts chyme at the rate best suited to digestion and absorption. [[K1 s. 285–286]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>What speeds up or slows down gastric emptying?</h3></div>
    <div data-viz="f63_frenler"></div>
    <p class="viz-cap" aria-live="polite"><b>No brake.</b> There is no brake from the duodenum: the emptying rate is determined by the consistency, volume and content of the chyme. Choose a brake or a meal. [[K1 s. 286]]</p>
    <p class="viz-foot">Model: the emptying-rate indicator is qualitative; the book gives no figures for the strength of the brakes.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Chyme:</b> liquids pass much faster than solids; as a solid approaches, the pyloric sphincter contracts and holds the solid in the stomach until it is almost liquefied. Increased volume speeds emptying. Protein passes fastest, then carbohydrate; a fatty meal empties slowest. [[K1 s. 286]]</p>
    <p><b>The four brakes of the duodenum:</b> distension (reflex inhibition by the enteric nervous system); acid (low pH triggers secretin release, which suppresses gastrin secretion; because gastrin stimulates motility, emptying slows); fat (lipid triggers CCK release, increasing pyloric tone and giving the small intestine time to digest fat that has already entered it); hyperosmolarity (a complex enteric reflex). In addition, sympathetic activity, pain, drugs (e.g. opioids) and diseases such as diabetic autonomic neuropathy, acute abdomen and ileus slow emptying. [[K1 s. 286]]</p>
  </div>
  <div class="cols" style="margin-top:14px">
    <div class="card"><span class="tag clin">Early dumping</span><p style="margin-top:8px">After gastric surgery, chyme passes into the duodenum quickly and largely undigested. Hyperosmolar chyme draws water osmotically from the extracellular fluid into the lumen; the duodenum distends rapidly: cramps, nausea, bloating. It begins shortly after a meal. [[K1 s. 285–286]]</p></div>
    <div class="card"><span class="tag clin">Late dumping (1–3 hours)</span><p style="margin-top:8px">Rapid absorption of a large carbohydrate load triggers substantial insulin release from pancreatic islet β cells. Glucose enters cells rapidly, but insulin levels take longer to return to normal, causing hypoglycaemia. [[K1 s. 286]]</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d63-aclik">
  <h2>Emptying time and preoperative fasting</h2>
  <p class="intro">Solids empty linearly after a lag, clear liquids empty exponentially without a lag; at any given moment the volume remaining in the stomach is much smaller for liquids, and fasting rules are based on this difference. [[K1 s. 286]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Gastric emptying curves and fasting times</h3></div>
    <div data-viz="f63_egri"></div>
    <p class="viz-cap" aria-live="polite"><b>Solid meal.</b> In the first 20–30 minutes there is very little emptying; then the volume falls approximately linearly. Move the time slider and change the type of liquid. [[K1 s. 286]]</p>
    <p class="viz-foot">The shape of the curves is from the book (solid: lag + linear; clear liquid: exponential); the slope and half-time are representative. The 6, 4 and 2 hour marks are the book's fasting recommendations.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The lag for solids gives time for food to mix with gastric secretions and for pepsin to begin breaking down proteins; after 30 minutes emptying is approximately linear. If a liquid is hyperosmolar, acidic or fatty, it empties more slowly and may resemble the linear pattern of solids. [[K1 s. 286]]</p>
    <p><b>Clinical importance.</b> The aim of fasting is to reduce the volume and acidity of gastric fluid and so lower the risk of aspiration. The risk is related to volume; therefore liquids can be taken much closer to anaesthesia than solids. Fasting for longer than necessary is harmful: patient discomfort, dehydration, electrolyte disturbance, increased PONV, impaired glycaemic control in patients with diabetes, and increased muscle catabolism after major surgery. [[K1 s. 286]]</p>
    <p>The European recommendations quoted by the book: solids 6 hours; breast-fed infants 4 hours (formula milk counts as a solid); clear liquids 2 hours (including carbohydrate drinks, and tea or coffee containing at most one-fifth of its volume as milk). [[K1 s. 287]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book quotes the 2011 European guideline; the 2022 ESAIC paediatric guideline shortened paediatric fasting times to 1 hour for clear liquids and 3 hours for breast milk (formula milk 4 hours, solids 6 hours).</div>
</section>

<section class="wrap blk ders-sec" id="d63-merkez">
  <h2>Vomiting and the vomiting centre</h2>
  <p class="intro">Vomiting is the involuntary, forceful and rapid expulsion of gastric contents through the mouth; the vomiting centre in the medulla gathers many inputs and coordinates this response. [[K1 s. 287]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Inputs to the vomiting centre</h3></div>
    <div data-viz="f63_merkez"></div>
    <p class="viz-cap" aria-live="polite"><b>Chemoreceptor trigger zone (CTZ).</b> On the floor of the fourth ventricle, in the area postrema; outside the blood–brain barrier, it receives blood directly from the systemic circulation. Its receptors: D2, 5-HT3, ACh, opioid, substance P (NK-1). Choose an input. [[K1 s. 287]]</p>
    <p class="viz-foot">Schematic brainstem and input map; positions are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Vomiting is usually preceded by nausea, an unpleasant feeling in the upper abdomen; nausea, however, often occurs without vomiting. The vomiting centre is an area in the medulla oblongata with no clearly defined anatomical border. It is in close contact with three structures but is not part of them: the respiratory centre, the nucleus tractus solitarius (which receives afferent input from cranial nerves) and the CTZ. [[K1 s. 287]]</p>
    <p>Because the CTZ lies outside the barrier, it responds faster to an emetic stimulus, and antiemetics do not need to cross the barrier to reach their target receptors. When an emetic stimulus arrives, the vomiting centre activates the parasympathetic and sympathetic systems and the motor neurones together, starting the sequence of events that expels gastric contents through the mouth. [[K1 s. 287]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d63-kusma">
  <h2>Phases of vomiting</h2>
  <p class="intro">Vomiting consists of three phases in sequence: the pre-ejection phase is preparatory, the retching phase closes the airway and mixes the contents, and the ejection phase empties the stomach. [[K1 s. 288]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Vomiting step by step</h3></div>
    <div data-viz="f63_kusma"></div>
    <p class="viz-cap" aria-live="polite"><b>Pre-ejection phase.</b> Nausea; gastric motility decreases, and reverse peristalsis of the small intestine pushes proximal contents back into the stomach. Press "Play". [[K1 s. 288]]</p>
    <p class="viz-foot">Schematic cross-section of the trunk; timing is representative.</p>
  </div>
  <div class="cols cols-3" style="margin-top:16px">
    <div class="card"><span class="tag basic">1 · Pre-ejection</span><p style="margin-top:8px">Nausea; gastric motility decreases; the small intestine pushes its contents back into the stomach by reverse peristalsis; HCO₃⁻-rich saliva through parasympathetic action; sweating and tachycardia through sympathetic action. [[K1 s. 288]]</p></div>
    <div class="card"><span class="tag basic">2 · Retching</span><p style="margin-top:8px">Deep inspiration, then the glottis closes (protecting the trachea from aspiration). The intercostal muscles, diaphragm and abdominal muscles contract rhythmically against the closed glottis: the alkaline contents of the small intestine mix with gastric contents and raise gastric pH; the increased intrathoracic pressure compresses the oesophagus and prevents reflux. [[K1 s. 288]]</p></div>
    <div class="card"><span class="tag basic">3 · Ejection</span><p style="margin-top:8px">The glottis stays closed; the pylorus contracts and contents are pushed into the body and fundus; the lower oesophageal sphincter (LOS) and oesophagus relax. The abdominal muscles contract and the diaphragm descends: intra-abdominal pressure suddenly rises and the contents pass into the oesophagus. The soft palate closes the nasopharynx, and reverse peristalsis of the oesophagus expels the contents through the mouth. [[K1 s. 288]]</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d63-ponv">
  <h2>Clinical importance: PONV and antiemetics</h2>
  <p class="intro">The cause of postoperative nausea and vomiting (PONV) is multifactorial; antiemetics target the receptors of the inputs to the vomiting centre: the CTZ, the vestibular apparatus and the GI tract. [[K1 s. 288]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Which input does the antiemetic block?</h3></div>
    <div data-viz="f63_antiemetik"></div>
    <p class="viz-cap" aria-live="polite"><b>Ondansetron.</b> A serotonin 5-HT3 antagonist; because it blocks the receptor both in the CTZ and in the GI tract, it has a wide range of clinical uses. Choose a drug. [[K1 s. 288]]</p>
    <p class="viz-foot">Schematic input map (a simplified version of the previous figure).</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Anaesthetic factors</th><th>Surgical factors</th><th>Patient factors</th></tr></thead>
    <tbody><tr>
      <td>Volatile anaesthetic and/or N₂O; intraoperative or postoperative opioid; high-dose anticholinesterase</td>
      <td>Prolonged surgery; middle ear surgery, laparoscopic surgery, neurosurgery</td>
      <td>Female; child; history of PONV; history of motion sickness; non-smoker</td>
    </tr></tbody>
  </table></div>
  <div class="blk-body" style="margin-top:12px">
    <p><b>Ways to reduce it:</b> avoiding emetic drugs (opioid-free or short-acting opioid only; regional anaesthesia or TIVA to avoid volatile anaesthetics), replacing the fasting deficit with intravenous fluid, and giving an antiemetic. [[K1 s. 288]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book contains two pharmacology errors: domperidone is not a butyrophenone but a benzimidazole derivative (the butyrophenone example is droperidol). Cyclizine is an H1 antagonist, not H2; the H1 in the book's list of vestibular inputs is correct.</div>
</section>

<section class="wrap blk ders-sec" id="d63-p1">
  <h2>In Part I</h2>
  <p class="intro">Asked in MTFs: the cells and stimulants of gastric secretions, gastrin feedback, IF and B12, the parietal cell mechanism and the alkaline tide, the difference between antacid, H2 antagonist and PPI, the phases of secretion, factors slowing emptying, dumping syndrome, solid and liquid emptying curves and fasting times, the CTZ and inputs to vomiting, the phases of vomiting, PONV risk factors and the receptors targeted by antiemetics. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz63-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz63-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz63-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d63-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"A patient arrives for emergency laparotomy having last eaten 3 hours ago. Explain the risk of aspiration physiologically. How do you prepare the gastric contents for induction?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Risk.</b> The risk of aspiration is related to gastric volume; fasting aims to reduce volume and acidity. [[K1 s. 286]]</li>
    <li><b>Emptying.</b> Solids: 20–30 min lag, then linear; clear liquid: exponential, no lag. 6 hours for solids, 2 hours for clear liquid. [[K1 s. 286–287]]</li>
    <li><b>What slows it in this patient.</b> Acute abdomen and ileus, pain, sympathetic activity, opioids; duodenal brakes (distension, acid–secretin, fat–CCK, hyperosmolarity). [[K1 s. 286]]</li>
    <li><b>Source of acid.</b> Parietal cell: CA, H⁺/K⁺-ATPase; stimulants histamine (H2, cAMP) &gt; ACh and gastrin. [[K1 s. 283–285]]</li>
    <li><b>Neutralisation.</b> Fast, non-particulate sodium citrate (particulate antacid causes lung injury if aspirated); slow but long-acting H2 antagonist or PPI. [[K1 s. 285]]</li>
    <li><b>If vomiting occurs.</b> CTZ and inputs; in retching the glottis closes, in ejection intra-abdominal pressure rises and the LOS relaxes. [[K1 s. 287–288]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw a graph with two axes: time (0–3 hours) and the content remaining in the stomach (%). For solids, a flat start of 20–30 minutes followed by a linear fall; for clear liquid, a rapidly falling exponential curve. Next to it add the parietal cell: CA, proton pump, Cl⁻/HCO₃⁻ exchange. [[K1 s. 284–286]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> What is the alkaline tide? Why does an H2 antagonist not stop acid completely? Why is dumping syndrome biphasic? What is the significance of the CTZ lying outside the blood–brain barrier? Where does ondansetron act? All the answers are in the sections above. [[K1 s. 284–288]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d63-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>About 2 L of gastric fluid per day: HCl and IF (parietal), pepsinogen (chief), gastrin (G), HCO₃⁻-rich mucus; high acid suppresses gastrin via somatostatin. [[K1 s. 283–284]]</li>
    <li>B12 is protected by haptocorrin in the stomach, transferred to IF in the duodenum and absorbed in the terminal ileum; without IF, megaloblastic anaemia (pernicious anaemia). [[K1 s. 283–284]]</li>
    <li>Acid: CO₂ + H₂O → (CA) H⁺ + HCO₃⁻; H⁺ is pumped into the lumen by H⁺/K⁺-ATPase, HCO₃⁻ to the blood in exchange for Cl⁻ (alkaline tide); the most potent stimulant is histamine. [[K1 s. 284–285]]</li>
    <li>Antacids act quickly and briefly. H2 antagonists and PPIs have a slower onset and a longer duration of action; non-particulate sodium citrate when there is a risk of aspiration. [[K1 s. 285]]</li>
    <li>About 30% of gastric acid is secreted during the cephalic phase and about 60% during the gastric phase. Secretin inhibits acid secretion during the intestinal phase. [[K1 s. 285]]</li>
    <li>The duodenum slows emptying through distension, acid, fat (CCK) and hyperosmolarity; solids empty linearly after a lag, whereas clear liquids empty exponentially; the 6–4–2 hour rule. [[K1 s. 286–287]]</li>
    <li>The vomiting centre is in the medulla; the CTZ is in the area postrema, outside the barrier; inputs are the CTZ, VIII, IX, X and the enteric nervous system, and higher centres. [[K1 s. 287]]</li>
    <li>Vomiting: pre-ejection, retching (closed glottis), ejection; PONV depends on anaesthetic, surgical and patient factors. [[K1 s. 288]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="63"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/62">← Chapter 62 · Saliva, oesophagus and swallowing</a>
    <a href="#/dersler/fizyoloji/64">Next: Chapter 64 · Gastrointestinal digestion and absorption →</a>
  </nav>
</section>`,
};
