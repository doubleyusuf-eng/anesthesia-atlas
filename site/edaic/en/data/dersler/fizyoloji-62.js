/* Fizyoloji Bölüm 62 · Tükürük, özofagus ve yutma (K1 İngilizce baskı s. 279–282).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz62-1'] = {
  no: 1, kok: 'Saliva and its production:', kagit: 'Paper A · physiology, Chapter 62', kaynak: '[[K1 s. 279]]',
  onermeler: [
    { t: 'An adult secretes 500–1000 mL of saliva per day.', d: true, n: 'True. The parotid, submandibular and sublingual glands secrete it; 98% of saliva is water. [[K1 s. 279]]' },
    { t: 'Saliva is hypertonic relative to plasma and its Na⁺ concentration is higher than that of plasma.', d: false, n: 'False. Saliva is hypotonic. Compared with plasma, it has a lower Na⁺ concentration and a higher K⁺ concentration. [[K1 s. 279]]' },
    { t: 'Salivary α-amylase works best at pH 7 and can digest up to 75% of starch before it is denatured by gastric acid.', d: true, n: 'True. It is the same enzyme as pancreatic amylase. [[K1 s. 279]]' },
    { t: 'At a high flow rate, the proportion of K⁺ and Cl⁻ in saliva increases.', d: false, n: 'False. At high flow, saliva is rich in Na⁺ and HCO₃⁻; the proportion of K⁺ and Cl⁻ increases at low flow. [[K1 s. 279]]' },
    { t: 'Aldosterone increases Na⁺ reabsorption and K⁺ secretion in the salivary ducts.', d: true, n: 'True. Its effect is similar to that in the kidney. [[K1 s. 279]]' },
  ],
};
VERI.sorular['fiz62-2'] = {
  no: 2, kok: 'Innervation of the salivary glands and swallowing:', kagit: 'Paper A · physiology, Chapter 62', kaynak: '[[K1 s. 279–280]]',
  onermeler: [
    { t: 'The parasympathetic fibres of the parotid gland come from the facial nerve (VII) and synapse in the submandibular ganglion.', d: false, n: 'False. The parasympathetic fibres of the parotid come from the glossopharyngeal nerve (IX) and synapse in the otic ganglion; fibres to the submandibular and sublingual glands travel via the facial nerve (VII) and synapse in the submandibular ganglion. [[K1 s. 280]]' },
    { t: 'Sympathetic stimulation causes a brief increase in saliva that is mostly mucous and rich in amylase, followed by a decrease in secretion.', d: true, n: 'True. It occurs through vasoconstriction and contraction of the myoepithelial cells. [[K1 s. 280]]' },
    { t: 'The oral phase is the only voluntary phase of swallowing.', d: true, n: 'True. The pharyngeal and oesophageal phases are involuntary. [[K1 s. 280]]' },
    { t: 'During swallowing, the laryngeal muscles that adduct the vocal cords are innervated by the superior laryngeal nerve.', d: false, n: 'False. The lateral cricoarytenoid, oblique and transverse arytenoid, and aryepiglottic muscles are all innervated by the recurrent laryngeal nerve. [[K1 s. 280]]' },
    { t: 'The primary peristaltic wave begins when the bolus stretches the oesophageal wall.', d: false, n: 'False. The primary wave is initiated during swallowing by the swallowing centre in the medulla and proceeds to the LOS wherever the bolus is; the wave that begins with stretch is the secondary wave. [[K1 s. 280]]' },
  ],
};
VERI.sorular['fiz62-3'] = {
  no: 3, kok: 'The lower oesophageal sphincter (LOS) and aspiration:', kagit: 'Paper A · physiology, Chapter 62', kaynak: '[[K1 s. 281]]',
  onermeler: [
    { t: 'Barrier pressure is the difference between LOS pressure and intragastric pressure.', d: true, n: 'True. LOS pressure is normally 20–30 mmHg and intragastric pressure 5–10 mmHg. [[K1 s. 281]]' },
    { t: 'Suxamethonium decreases LOS tone.', d: false, n: 'False. Suxamethonium, metoclopramide and anticholinesterases (neostigmine, edrophonium) increase LOS tone. [[K1 s. 281]]' },
    { t: 'Non-depolarising muscle relaxants have no significant effect on LOS tone.', d: true, n: 'True. [[K1 s. 281]]' },
    { t: 'Aspiration of more than 25 mL of gastric fluid with a pH below 2.5 is considered sufficient to cause severe pneumonitis.', d: true, n: 'True. This pneumonitis associated with general anaesthesia is Mendelson’s syndrome. [[K1 s. 281]]' },
    { t: 'A hiatus hernia lowers barrier pressure in part because the acute angle the oesophagus makes as it passes through the diaphragm is lost.', d: true, n: 'True. The other mechanism: because the LOS is no longer at the level of the diaphragmatic opening, the diaphragm can no longer assist LOS contraction. [[K1 s. 281]]' },
  ],
};

const D62_NAV = [
  ['d62-tukuruk', 'Functions of saliva'], ['d62-uretim', 'Saliva production'], ['d62-sinir', 'Innervation of the glands'],
  ['d62-yutma', 'Oral and pharyngeal phases'], ['d62-ozofagus', 'Oesophagus and peristalsis'], ['d62-bariyer', 'Barrier pressure and reflux'],
  ['d62-aspirasyon', 'Aspiration'],
  ['d62-p1', 'Part I'], ['d62-p2', 'Part II'], ['d62-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/62'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 5 · Chapter 62', baslik: 'Saliva, oesophagus and swallowing',
  lede: 'Saliva lubricates the bolus and starts digestion. During swallowing, the airway closes as the bolus passes into the oesophagus. The lower oesophageal sphincter prevents reflux of gastric contents. Disruption of these protective mechanisms during anaesthesia leads to aspiration. [[K1 s. 279–281]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D62_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d62-tukuruk">
  <h2>Composition and functions of saliva</h2>
  <p class="intro">500–1000 mL of saliva is secreted per day; 98% is water, and each component of the remaining 2% corresponds to a function. [[K1 s. 279]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From component to function</h3></div>
    <div data-viz="f62_islev"></div>
    <p class="viz-cap" aria-live="polite"><b>Mucin → lubrication.</b> The lubricating property of saliva comes mainly from mucin; it protects the mucosa of the pharynx and oesophagus as the bolus is swallowed. Touch a component. [[K1 s. 279]]</p>
    <p class="viz-foot">Schematic matching map.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Saliva is produced by the parotid, submandibular and sublingual glands; the stimuli are the thought, smell and taste of food and the presence of food in the mouth or stomach. Saliva is <b>hypotonic</b>: Na⁺ is lower than in plasma and K⁺ is higher. The resting pH is 7.0; it rises to 8.0 when HCO₃⁻ secretion increases. [[K1 s. 279]]</p>
    <p><b>Digestion.</b> α-Amylase is the same enzyme as pancreatic amylase: it breaks down carbohydrate polymers, works best at pH 7 (the pH of saliva) and digests up to 75% of starch before it is denatured in gastric acid. Lingual lipase begins triglyceride digestion; pancreatic lipase is immature in the neonate, who digests milk fat poorly, so lingual lipase is important. Haptocorrin binds vitamin B₁₂ and protects it from the low pH of the stomach. [[K1 s. 279]]</p>
    <p><b>Acid neutralisation.</b> Saliva containing HCO₃⁻ dilutes and neutralises gastric acid that refluxes into the oesophagus or reaches the mouth in vomiting; secretion rises markedly just before vomiting and protects the dental enamel. <b>Antibacterial action:</b> despite thiocyanate, lysozyme, lactoferrin and IgA, there is little evidence of a significant bacteriostatic effect in humans. [[K1 s. 279]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d62-uretim">
  <h2>Saliva production: acinus and duct</h2>
  <p class="intro">Saliva is made in two stages: the acinus produces an isotonic primary secretion similar in composition to plasma; the duct converts it into a hypotonic secondary secretion. [[K1 s. 279]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Ion exchange along the duct and flow rate</h3></div>
    <div data-viz="f62_kanal"></div>
    <p class="viz-cap" aria-live="polite"><b>Low flow.</b> The duct reabsorbs Na⁺ and Cl⁻ and secretes K⁺ and HCO₃⁻; saliva reaching the mouth has a high proportion of K⁺ and Cl⁻. Increase the flow rate or switch on aldosterone. [[K1 s. 279]]</p>
    <p class="viz-foot">Model: ion levels are qualitative; the book gives no concentrations for saliva.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The glands consist of acini and ducts surrounded by contractile myoepithelial cells. Acinar cells transport electrolytes actively, and water follows passively. In the duct, reabsorption is faster than secretion, so saliva becomes more hypotonic as it travels along. As flow increases, saliva becomes richer in Na⁺ and HCO₃⁻. Aldosterone, as in the kidney, increases Na⁺ reabsorption and K⁺ secretion. [[K1 s. 279]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d62-sinir">
  <h2>Innervation of the salivary glands</h2>
  <p class="intro">The basic secretory unit is the acinus; the acini of all three glands receive both parasympathetic and sympathetic fibres, and stimulation of each system produces saliva of a different composition. [[K1 s. 279–280]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Parasympathetic pathways and the effects of autonomic stimulation on saliva</h3></div>
    <div data-viz="f62_sinir"></div>
    <p class="viz-cap" aria-live="polite"><b>Parasympathetic · parotid.</b> Glossopharyngeal nerve (IX); preganglionic fibres synapse in the otic ganglion. Select a gland or sympathetic stimulation. [[K1 s. 280]]</p>
    <p class="viz-foot">Schematic pathway map; anatomical positions and the secretion curve are representative.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th></th><th>Parasympathetic stimulation</th><th>Sympathetic stimulation</th></tr></thead>
    <tbody>
      <tr><td><b>Acinar vessels</b></td><td>Vasodilatation</td><td>Vasoconstriction</td></tr>
      <tr><td><b>Myoepithelium</b></td><td colspan="2">Contraction (with both)</td></tr>
      <tr><td><b>Saliva</b></td><td>Mostly serous, rich in electrolytes</td><td>Briefly mostly mucous, rich in amylase; then secretion decreases</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:8px">[[K1 s. 280]]</p>
</section>

<section class="wrap blk ders-sec" id="d62-yutma">
  <h2>Swallowing: oral and pharyngeal phases</h2>
  <p class="intro">The swallowing reflex is directed by the swallowing centre in the medulla oblongata: as the bolus passes from the mouth through the pharynx into the oesophagus, the larynx closes and pulmonary aspiration is prevented. [[K1 s. 280]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The path of the bolus, step by step</h3></div>
    <div data-viz="f62_yutma"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Oral phase (voluntary).</b> The tongue pushes the bolus against the hard palate; sensory input from the palate reaches the medulla and triggers the involuntary phases (the book attributes this input to the glossopharyngeal nerve; see the note below). Press "Next". [[K1 s. 280]]</p>
    <p class="viz-foot">Schematic sagittal section; the apnoea bar shows the 1–2 s period, and the durations of the steps are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Swallowing has three phases; only the oral phase is voluntary. In the pharyngeal phase the medulla successively closes the nasopharynx with the soft palate, then adducts the vocal cords (lateral cricoarytenoid, oblique and transverse arytenoid muscles) and then the aryepiglottic folds (aryepiglottic muscles); all of these laryngeal muscles are innervated by the <b>recurrent laryngeal nerve</b>. The digastric and stylohyoid muscles raise the hyoid, and the larynx moves up and forward; the epiglottis tilts down and directs the bolus away from the larynx into the posterior pharynx. [[K1 s. 280]]</p>
    <p>The superior and middle pharyngeal constrictors push the bolus down; the normally closed inferior constrictor (<b>cricopharyngeus</b>, the upper oesophageal sphincter) relaxes and lets it through. The larynx is closed by the true and false vocal cords and covered by the epiglottis, and does not open until the bolus has passed: breathing is not possible in this phase, and the respiratory centre coordinates a 1–2 s period of <b>apnoea</b>. [[K1 s. 280]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> General sensation from the hard palate is carried not by the glossopharyngeal nerve but by the maxillary branch of the trigeminal nerve (V2; greater palatine and nasopalatine nerves). The pharyngeal phase is chiefly triggered by contact of the bolus with the oropharynx and the base of the tongue; the sensation of this region is carried by the glossopharyngeal nerve.</div>
</section>

<section class="wrap blk ders-sec" id="d62-ozofagus">
  <h2>Oesophagus and the oesophageal phase</h2>
  <p class="intro">The oesophagus is a muscular tube that carries food from the pharynx to the stomach: when the bolus enters, the upper sphincter closes, the LOS partly relaxes and peristalsis pushes the bolus down. [[K1 s. 280–281]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Primary and secondary peristaltic waves</h3></div>
    <div data-viz="f62_peristalsis"></div>
    <p class="viz-cap" aria-live="polite"><b>Primary wave.</b> Initiated by the swallowing centre; the wave proceeds from the start of the oesophagus to the LOS, wherever the bolus is. Press "Swallow" or select the secondary wave. [[K1 s. 280]]</p>
    <p class="viz-foot">Schematic; wave speed and tube proportions are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The oesophageal phase is also involuntary. The enteric nervous system propagates both wave types; the <b>secondary wave</b> is initiated when the bolus stretches the oesophageal wall. By the time the wave reaches the LOS, the sphincter is fully relaxed; once the bolus has passed, the smooth muscle of the LOS contracts and prevents reflux. [[K1 s. 280]]</p>
    <p>The upper third contains skeletal (striated) muscle and the lower two thirds smooth muscle; even so, peristalsis proceeds without interruption along the whole length. The resting pressure of the upper oesophageal sphincter is high (up to 100 mmHg). [[K1 s. 281]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The muscle transition is not sharp: the middle third is a mixture of striated and smooth muscle, and pure smooth muscle is found only in the lower third.</div>
</section>

<section class="wrap blk ders-sec" id="d62-bariyer">
  <h2>Barrier pressure and gastro-oesophageal reflux</h2>
  <p class="intro">The main defence against reflux is the <b>barrier pressure</b>: LOS pressure (normally 20–30 mmHg) minus intragastric pressure (normally 5–10 mmHg). [[K1 s. 281]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>What lowers barrier pressure?</h3></div>
    <div data-viz="f62_bariyer"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> Tonic contraction of smooth muscle in the distal 2–4 cm of the oesophagus forms the LOS at the diaphragmatic hiatus. Diaphragmatic contraction helps maintain closure, and the acute angle of entry also reduces reflux. Select a condition or drug. [[K1 s. 281]]</p>
    <p class="viz-foot">Model: the normal ranges are from the book; the effect of the conditions on pressure is representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Barrier pressure falls in four situations. <b>Swallowing:</b> the LOS relaxes when the wave arrives. <b>Pregnancy:</b> progesterone lowers LOS tone, and the gravid uterus increases intra-abdominal pressure. <b>Hiatus hernia:</b> because the LOS is no longer at the level of the diaphragmatic opening, the diaphragmatic assistance is lost and the acute angle disappears. <b>Drugs:</b> see the table. [[K1 s. 281]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:12px"><table class="tbl">
    <thead><tr><th>Decrease LOS tone</th><th>Increase it</th><th>No significant effect</th></tr></thead>
    <tbody><tr><td>Alcohol, volatile anaesthetics, propofol, thiopental, opioids, atropine, glycopyrronium</td><td>Metoclopramide, suxamethonium, anticholinesterases (neostigmine, edrophonium)</td><td>Non-depolarising muscle relaxants</td></tr></tbody>
  </table></div>
  <div class="blk-body" style="margin-top:12px">
    <p><b>Clinical importance: gastro-oesophageal reflux disease.</b> Gastric acid enters the oesophagus, damages the mucosa and causes retrosternal pain. Causes: increased intra-abdominal pressure (obesity, gravid uterus, acute abdomen), low barrier pressure and hiatus hernia. [[K1 s. 281]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d62-aspirasyon">
  <h2>Clinical importance: aspiration pneumonia and Mendelson’s syndrome</h2>
  <p class="intro">Aspiration pneumonia is the entry of foreign material (most often vomit, food, fluid or oral and nasal secretions) into the tracheobronchial tree, causing infection and inflammation in the lung. [[K1 s. 280–281]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The Mendelson threshold and precautions</h3></div>
    <div data-viz="f62_aspirasyon"></div>
    <p class="viz-cap" aria-live="polite"><b>No precautions.</b> Aspirated gastric fluid of more than 25 mL with a pH below 2.5 is considered sufficient to cause severe pneumonitis. Switch on the precautions one by one. [[K1 s. 281]]</p>
    <p class="viz-foot">Model: only the 25 mL and pH 2.5 thresholds are from the book; how far each precaution shifts the point is representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Causes.</b> Reduced consciousness that suppresses the cough reflex (alcohol intoxication, drug overdose, general anaesthesia); oesophageal diseases (gastro-oesophageal reflux, stricture, tracheo-oesophageal fistula); swallowing problems: generalised weakness of the pharyngeal muscles (myasthenia gravis, motor neurone disease, Guillain–Barré syndrome, critical illness polyneuropathy) or damage to the swallowing centre or its connections (multiple sclerosis, stroke). [[K1 s. 280–281]]</p>
    <p><b>Mendelson’s syndrome</b> is the pneumonitis caused by aspiration of gastric contents associated with general anaesthesia. In a high-risk patient, prevention is multifaceted: preoperative fasting; a nasogastric tube that is left on free drainage in bowel obstruction and aspirated before induction; neutralisation of acid with an H₂ receptor antagonist (e.g. ranitidine) or a non-particulate antacid (e.g. sodium citrate); rapid sequence induction with cricoid pressure; induction in the semi-recumbent position. [[K1 s. 281]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Ranitidine was withdrawn from the market in many countries in 2020 because of NDMA impurity; another H₂ antagonist such as famotidine is used instead today.</div>
</section>

<section class="wrap blk ders-sec" id="d62-p1">
  <h2>In Part I</h2>
  <p class="intro">Topics tested in MTF questions: the volume, composition and tonicity of saliva, the function of the enzymes, the effect of flow rate on composition, the parasympathetic pathways of the glands, the phases of swallowing and the nerve supply of the laryngeal muscles, primary and secondary peristalsis, barrier pressure and drugs that change LOS tone, the Mendelson threshold. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz62-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz62-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz62-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d62-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"What normally prevents gastric contents from passing into the oesophagus and lungs? How does anaesthesia impair this protection, and how would you prevent reflux and aspiration?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>LOS.</b> Tonic contraction of the distal 2–4 cm of smooth muscle at the diaphragmatic hiatus; diaphragmatic assistance and a acute angle of entry. [[K1 s. 281]]</li>
    <li><b>Barrier pressure.</b> LOS (20–30 mmHg) − intragastric (5–10 mmHg). Decreased by: swallowing, pregnancy, hiatus hernia, drugs. [[K1 s. 281]]</li>
    <li><b>Drugs.</b> Decrease: alcohol, volatiles, propofol, thiopental, opioids, atropine, glycopyrronium. Increase: metoclopramide, suxamethonium, neostigmine. Non-depolarisers have no effect. [[K1 s. 281]]</li>
    <li><b>Airway protection.</b> In the pharyngeal phase, vocal cord and aryepiglottic fold adduction (recurrent laryngeal nerve), the epiglottis, 1–2 s apnoea; when consciousness is reduced, the cough reflex is suppressed. [[K1 s. 280–281]]</li>
    <li><b>Mendelson’s syndrome.</b> Aspiration of gastric contents associated with general anaesthesia; a volume > 25 mL at pH < 2.5 is considered sufficient to cause severe pneumonitis. [[K1 s. 281]]</li>
    <li><b>Prevention.</b> Fasting; in bowel obstruction, aspirate gastric contents via an NG tube before induction; H₂ antagonist, sodium citrate; rapid sequence induction with cricoid pressure; semi-recumbent position. [[K1 s. 281]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw the stomach and the oesophagus, showing where the oesophagus passes through the diaphragm; write "20–30 mmHg" on the LOS and "5–10 mmHg" on the stomach, and label the difference between them "barrier pressure". Next to it draw a hiatus hernia, showing the LOS rising above the diaphragm and the acute angle lost. [[K1 s. 281]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why does reflux increase in a pregnant patient? Does suxamethonium increase reflux? Why can we not breathe while swallowing? Why is saliva hypotonic? Why is lingual lipase important in the neonate? All the answers are in the sections above. [[K1 s. 279–281]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d62-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Saliva: 500–1000 mL per day, 98% water, hypotonic (low Na⁺, high K⁺), pH 7.0–8.0; functions are lubrication, digestion and acid neutralisation. [[K1 s. 279]]</li>
    <li>The acinus produces an isotonic primary secretion; the duct reabsorbs Na⁺/Cl⁻ and secretes K⁺/HCO₃⁻. Saliva is rich in Na⁺ and HCO₃⁻ at high flow rates and in K⁺ and Cl⁻ at low flow rates. Aldosterone increases ductal Na⁺ reabsorption and K⁺ secretion. [[K1 s. 279]]</li>
    <li>Parasympathetic: abundant serous saliva; parotid IX → otic ganglion, submandibular and sublingual VII → submandibular ganglion → lingual nerve. Sympathetic: a brief increase in mucous, amylase-rich saliva, followed by a fall in secretion. [[K1 s. 280]]</li>
    <li>Swallowing: oral (voluntary), pharyngeal and oesophageal (involuntary); the larynx closes, 1–2 s apnoea; laryngeal adductors are innervated by the recurrent laryngeal nerve. [[K1 s. 280]]</li>
    <li>The swallowing centre initiates the primary wave, and stretching of the oesophageal wall initiates the secondary wave; upper sphincter up to 100 mmHg, LOS distal 2–4 cm. [[K1 s. 280–281]]</li>
    <li>Barrier pressure = LOS (20–30) − intragastric (5–10 mmHg); swallowing, pregnancy, hiatus hernia and many anaesthetics lower it; suxamethonium, metoclopramide and neostigmine raise it. [[K1 s. 281]]</li>
    <li>Mendelson: gastric fluid > 25 mL, pH < 2.5; precautions are fasting, NG tube, H₂ antagonist and sodium citrate, rapid sequence induction with cricoid pressure, semi-recumbent position. [[K1 s. 281]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="62"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/61">← Chapter 61 · The eye and intraocular pressure</a>
    <a href="#/dersler/fizyoloji/63">Next: Chapter 63 · The stomach and vomiting →</a>
  </nav>
</section>`,
};
