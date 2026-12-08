/* Fizyoloji Bölüm 26 · Anestezi ve akciğer (K1 İngilizce baskı s. 107–110).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz26-1'] = {
  no: 1, kok: 'For the effects of drugs used in anaesthesia on the respiratory system:', kagit: 'Paper A · physiology, Chapter 26', kaynak: '[[K1 s. 107–108]]',
  onermeler: [
    { t: 'Among the volatile agents, halothane depresses the ventilatory response to hypercapnia the most.', d: false, n: 'False. According to the ranking in the book, halothane depresses it the least: enflurane > desflurane > isoflurane > sevoflurane > halothane. N₂O has no effect on this response, and ether can increase V̇E. [[K1 s. 107]]' },
    { t: 'Propofol suppresses the laryngeal reflexes; this allows a laryngeal mask airway to be inserted.', d: true, n: 'True. The anaesthetist makes use of this effect. For the same reason, laryngospasm is less frequent with propofol induction than with inhalational induction. [[K1 s. 107–108]]' },
    { t: 'Like the other intravenous agents, ketamine suppresses the airway reflexes and spontaneous ventilation.', d: false, n: 'False. Ketamine differs from the other intravenous agents in this respect: it maintains cardiovascular stability and preserves airway reflexes and spontaneous ventilation. Atlas note: preservation of reflexes is relative and is no guarantee against aspiration. [[K1 s. 107]]' },
    { t: 'Opioids depress the respiratory centre but do not affect the cough reflex.', d: false, n: 'False. Opioids have an antitussive effect: they suppress the cough reflex. They also reduce the respiratory rate and blunt the response to hypercapnia; morphine can trigger bronchospasm through histamine release. [[K1 s. 107]]' },
    { t: 'In spinal anaesthesia, although the intrathecal local anaesthetic may rise high enough to cause intercostal muscle weakness, the diaphragm is not affected unless the block is exceptionally high.', d: true, n: 'True. The diaphragm is innervated by the C3–5 roots. Intercostal weakness is seen most often in obstetric anaesthesia, where sensory levels of T2–T4 are typical. [[K1 s. 108]]' },
  ],
};
VERI.sorular['fiz26-2'] = {
  no: 2, kok: 'For the effects of general anaesthesia on the lungs:', kagit: 'Paper A · physiology, Chapter 26', kaynak: '[[K1 s. 108–109]]',
  onermeler: [
    { t: 'Because the endotracheal tube bypasses the larynx, physiological PEEP is lost and the patient becomes prone to atelectasis.', d: true, n: 'True. The vocal cords, slightly adducted during expiration, generate a physiological PEEP of 3–5 cmH₂O; the tube abolishes this. This is why extrinsic PEEP at a physiological level is applied after intubation. [[K1 s. 108]] [[K1 s. 24]]' },
    { t: 'Bronchospasm is most common in children, especially during inhalational induction.', d: false, n: 'False. This describes laryngospasm. Bronchospasm is more common in patients who already have reactive airways (asthmatics, smokers). [[K1 s. 108]]' },
    { t: 'According to the Hagen–Poiseuille equation, if the internal radius of a tube is halved, the resistance to laminar gas flow increases 16-fold.', d: true, n: 'True. Resistance is inversely proportional to r⁴: (1/2)⁴ = 1/16. This is why a narrow ETT increases the work of breathing; the large internal radius of an LMA makes it suitable for spontaneous ventilation. [[K1 s. 89, 108]]' },
    { t: 'General anaesthesia reduces the FRC below the closing capacity in otherwise healthy middle-aged patients.', d: true, n: 'True. The small airways close during tidal breathing, and V̇/Q̇ mismatch and hypoxaemia develop. CC increases with age and in a supine person reaches the FRC at 45 years. [[K1 s. 108]] [[K1 s. 55]]' },
    { t: 'Volatile anaesthetic agents impair hypoxic pulmonary vasoconstriction and thereby contribute to V̇/Q̇ mismatch.', d: true, n: 'True. HPV diverts blood away from poorly ventilated alveoli; when it is impaired, these alveoli continue to be perfused. According to Chapter 23, marked inhibition is seen above 1 MAC; intravenous agents have no effect on HPV. [[K1 s. 109]] [[K1 s. 100]]' },
  ],
};
VERI.sorular['fiz26-3'] = {
  no: 3, kok: 'For postoperative pulmonary complications and ways to reduce them:', kagit: 'Paper A · physiology, Chapter 26', kaynak: '[[K1 s. 109–110]]',
  onermeler: [
    { t: 'Laparoscopic surgery increases the frequency of postoperative pulmonary complications compared with open surgery.', d: false, n: 'False. Although pneumoperitoneum increases intraoperative compression atelectasis, according to the book laparoscopic surgery reduces the frequency of postoperative pulmonary complications. [[K1 s. 109]]' },
    { t: 'Long-acting neuromuscular blockers (e.g. pancuronium) cause postoperative respiratory failure more often than short- and intermediate-acting agents.', d: true, n: 'True. This is why neuromuscular monitoring and reversal of the block are part of the preventive measures. [[K1 s. 109–110]]' },
    { t: '100% O₂ is recommended during maintenance of anaesthesia to prevent absorption atelectasis.', d: false, n: 'False. 100% O₂ causes absorption atelectasis; it is avoided. Even adding 20% nitrogen to the fresh gas flow helps keep the alveoli open. [[K1 s. 109]]' },
    { t: 'Postoperative shivering increases metabolic demand while the response of the respiratory centre to hypercapnia and hypoxaemia is blunted by the residual effects of anaesthetics and opioids.', d: true, n: 'True. Type 1 or type 2 respiratory failure may result; intraoperative normothermia minimises the risk of shivering. [[K1 s. 109]]' },
    { t: 'Hypokalaemia and hypocalcaemia can aggravate respiratory muscle weakness due to inadequately reversed neuromuscular block.', d: true, n: 'True. These electrolyte disturbances may arise from fluid shifts between body compartments and from increased mineralocorticoid activity as part of the stress response. [[K1 s. 109]]' },
  ],
};

const D26_NAV = [
  ['d26-ilac', 'Drugs'], ['d26-arac', 'Airway devices'], ['d26-frc', 'FRC and closure'],
  ['d26-atelektazi', 'Atelectasis'], ['d26-vq', 'Ventilation–perfusion'], ['d26-postop', 'Postoperative period'],
  ['d26-p1', 'Part I'], ['d26-p2', 'Part II'], ['d26-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/26'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 2 · Respiratory physiology · Chapter 26', baslik: 'Anaesthesia and the lung',
  lede: 'Drugs used in anaesthesia affect the respiratory centre, chemoreceptors and airways; airway devices and the fall in FRC cause atelectasis and V̇/Q̇ mismatch; the effects persist after surgery. [[K1 s. 107–110]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D26_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d26-ilac">
  <h2>How do anaesthetic drugs affect the respiratory system?</h2>
  <p class="intro">Most drugs used in anaesthesia act on the respiratory centre in the medulla, the peripheral chemoreceptors or the airways; it is easiest to order their effects by drug class. [[K1 s. 107]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Where do drugs affect the respiratory system?</h3></div>
    <div data-viz="f26_ilac"></div>
    <p class="viz-cap" aria-live="polite"><b>Awake.</b> V<sub>T</sub> 500 mL × RR 15/min = V̇<sub>E</sub> 7500 mL/min; 150 mL of each breath stays in the dead space, V̇<sub>A</sub> 5250 mL/min. Select a drug class: which target is affected, and how does breathing change? [[K1 s. 47]]</p>
    <p class="viz-foot">Schematic. Sites of action are from the book [[K1 s. 91, 96, 100, 107–108]]; RR and V<sub>T</sub> values show direction only. V̇<sub>A</sub> = RR × (V<sub>T</sub> − 150 mL) [[K1 s. 47]].</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Drug class</th><th>Effect on the respiratory system</th></tr></thead>
      <tbody>
        <tr><td><b>Volatile agents</b> (dose-dependent)</td><td>RR increases, V<sub>T</sub> decreases. The ventilatory response to hypercapnia is blunted: enflurane &gt; desflurane &gt; isoflurane &gt; sevoflurane &gt; halothane. Exceptions: N₂O has no effect, ether can increase V̇<sub>E</sub>. [[K1 s. 107]]</td></tr>
        <tr><td><b>Intravenous agents</b></td><td>A brief stimulation at induction, followed by sudden depression of the respiratory centre: V<sub>T</sub> falls, and apnoea may occur, especially with propofol. Propofol suppresses the laryngeal reflexes (an LMA can be inserted) and is thought to abolish the response of the peripheral chemoreceptors to hypoxaemia. Ketamine preserves the airway reflexes and spontaneous ventilation in addition to cardiovascular stability. [[K1 s. 107]]</td></tr>
        <tr><td><b>Opioids</b></td><td>Respiratory centre depression (RR decreases, hypercapnic response blunted); antitussive effect; histamine release with morphine, causing bronchospasm in susceptible patients; rarely, chest wall rigidity that makes ventilation difficult after rapid IV injection of a potent opioid (wooden chest syndrome). [[K1 s. 107]]</td></tr>
        <tr><td><b>Benzodiazepines</b></td><td>Respiratory centre depression: RR decreases, hypercapnic response blunted. [[K1 s. 107]]</td></tr>
        <tr><td><b>Muscle relaxants</b> (depolarising, non-depolarising)</td><td>Respiratory muscle paralysis: mechanical ventilation is required; the block must be adequately reversed to prevent postoperative respiratory failure. Atracurium can cause bronchospasm through histamine release. Suxamethonium and mivacurium cause prolonged respiratory muscle weakness in patients with low plasma cholinesterase (suxamethonium apnoea). [[K1 s. 107]]</td></tr>
        <tr><td><b>NSAIDs</b></td><td>Bronchospasm in susceptible asthmatics. [[K1 s. 108]]</td></tr>
        <tr><td><b>Neuraxial local anaesthetic</b></td><td>In spinal anaesthesia the intrathecal drug can rise high enough to cause intercostal weakness; most often in obstetric anaesthesia, where the sensory level is typically T2–T4. The diaphragm (C3–5) is spared unless the block is exceptionally high. [[K1 s. 108]]</td></tr>
      </tbody>
    </table>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The classic cause of suxamethonium apnoea lasting hours is a genetically abnormal (atypical) plasma cholinesterase. An acquired reduction in enzyme level in pregnancy or liver disease usually prolongs the block only modestly.</div>
</section>

<section class="wrap blk ders-sec" id="d26-arac">
  <h2>How do airway devices affect the lung?</h2>
  <p class="intro">A tube or mask stimulates the airway, bypasses the upper airway and larynx, makes gas flow through a narrow channel and adds volume to the dead space. [[K1 s. 108]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>How narrow is the tube, how large is the dead space?</h3></div>
    <div data-viz="f26_tup"></div>
    <p class="viz-cap" aria-live="polite"><b>Adult ETT, 8.0 mm (×1).</b> Reduce the internal diameter: in laminar flow resistance is inversely proportional to the fourth power of the radius, so halving the diameter increases it 16-fold. [[K1 s. 89, 108]]</p>
    <p class="viz-foot">Model: R = 8ηl/πr⁴, same length and laminar flow; only ratios are shown [[K1 s. 89]]. Paediatric ETT size: uncuffed (age/4) + 4, cuffed (age/4) + 3.5 [[K1 s. 418–419]]. Adult values are from the book [[K1 s. 47]]; those for the 16 kg child are schematic (V<sub>T</sub> 7 mL/kg [[K1 s. 419]]).</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <ul>
      <li><b>Laryngospasm, bronchospasm.</b> Laryngoscopy, intubation or LMA insertion can trigger both. Bronchospasm is common in reactive airways (asthmatics, smokers); laryngospasm is common in children, especially with inhalational induction; propofol is useful because it suppresses the laryngeal reflexes. [[K1 s. 108]]</li>
      <li><b>Humidification.</b> An ETT and an LMA bypass the upper airway; warming, humidification and filtration are usually taken over by a heat and moisture exchanger (HME). If it is inadequate, dry, sticky secretions and mucus plugs form. [[K1 s. 108]]</li>
      <li><b>Loss of physiological PEEP.</b> An ETT also bypasses the larynx: the physiological PEEP of 3–5 cmH₂O is lost and the patient becomes prone to atelectasis. [[K1 s. 108]]</li>
      <li><b>Work of breathing.</b> Resistance depends on the internal radius of the device (Hagen–Poiseuille). A wide-bore LMA is suitable for spontaneous breathing, whereas a narrow ETT increases the work of breathing; this matters in a small child whose tube is very narrow and in an intensive care patient being weaned from the ventilator. [[K1 s. 108]]</li>
      <li><b>Dead space.</b> Every airway device increases the mechanical dead space: if V̇<sub>A</sub> is to be maintained, V̇<sub>E</sub> must increase, sometimes considerably. [[K1 s. 108]]</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="d26-frc">
  <h2>Lung volume: why does the FRC fall, and why does it matter?</h2>
  <p class="intro">At induction of general anaesthesia the functional residual capacity (FRC), the body's main O₂ store during apnoea, inevitably falls. [[K1 s. 108]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>FRC and closing capacity: from standing to the operating table</h3></div>
    <div data-viz="f26_frc"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Standing, awake.</b> FRC is about 3000 mL, with tidal breathing (500 mL) above it. In a 45-year-old the closing capacity (CC) lies below the FRC: the small airways are open. Follow the steps and change the patient. [[K1 s. 50, 55]]</p>
    <p class="viz-foot">Schematic model. From the book: standing FRC 3000 mL, change on lying supine −1000 mL [[K1 s. 50–51]]; with preoxygenation the O₂ in the FRC ≈ 0.9 × FRC [[K1 s. 52]]; CC reaches the FRC at 45 years supine and 60 years standing [[K1 s. 55]]. Other magnitudes and CC values are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>There are four reasons for the fall: the supine position, relaxation of the chest wall muscles under general anaesthesia, associated disease (acute abdomen, obesity) and patient group (paediatric, obstetric). In theatre, the lithotomy and Trendelenburg positions increase the pressure of the abdominal contents on the diaphragm and reduce the FRC further. [[K1 s. 108]]</p>
    <p>CC is the volume at which the small airways begin to close during expiration, and it increases with age. [[K1 s. 55]] Anaesthesia lowers the FRC below the CC in an otherwise healthy middle-aged patient, and hypoxaemia develops. Low volume also reduces the airway radius (resistance and work of breathing increase) and increases pulmonary vascular resistance. [[K1 s. 108]]</p>
    <p>A semi-sitting position can help maximise the FRC, and hence the volume of O₂ in the lungs, at induction. Some patients, such as the obese, are particularly prone to hypoxaemia at induction despite adequate preoxygenation. [[K1 s. 108]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d26-atelektazi">
  <h2>Atelectasis: absorption and compression</h2>
  <p class="intro">Atelectasis has three causes: absorption of the gases behind a closed airway, compression of the alveoli and loss of pulmonary surfactant; under general anaesthesia the first two are common. [[K1 s. 108]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The alveolus behind a closed airway: which gas remains?</h3></div>
    <div data-viz="f26_atelektazi"></div>
    <p class="viz-cap" aria-live="polite"><b>Room air.</b> Most of the alveolar gas is N₂. When a small airway closes, O₂ passes into the blood, but very little N₂ diffuses across the alveolar–capillary barrier: the N₂ stays in the alveolus and keeps it open. Change the inspired gas and play. [[K1 s. 108]]</p>
    <p class="viz-foot">Schematic model: O₂ and N₂O are absorbed quickly, N₂ very slowly; times and volumes are representative, CO₂ and water vapour are not shown [[K1 s. 108–109]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Absorption.</b> Under anaesthesia, readily diffusible gases (O₂, N₂O) coincide with small airway closure (CC reaching the reduced FRC): the entire contents of the closed alveolus can pass into the blood and the alveolus collapses. This is why 100% O₂ is a trade-off: it enlarges the O₂ store in the FRC but promotes absorption atelectasis. [[K1 s. 108–109]]</p>
    <p><b>Compression.</b> Reduced diaphragmatic tone and the pressure of the abdominal contents together produce basal atelectasis; loss of physiological PEEP and raised intra-abdominal pressure (e.g. pneumoperitoneum) aggravate it. [[K1 s. 109]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d26-vq">
  <h2>Ventilation–perfusion mismatch under anaesthesia</h2>
  <p class="intro">Loss of volume, atelectasis, positive-pressure ventilation and impaired HPV combine to create V̇/Q̇ mismatch and hypoxaemia. [[K1 s. 109]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The supine lung: awake and under general anaesthesia</h3></div>
    <div data-viz="f26_vq"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Awake, spontaneous breathing.</b> In a supine patient the posterior (dependent) regions are both better perfused and better ventilated; ventilation and perfusion are largely matched. Follow the steps. [[K1 s. 68–69]]</p>
    <p class="viz-foot">Schematic; magnitudes show direction only [[K1 s. 64–65, 72, 99–100, 108–109]]. The shift of ventilation anteriorly is not in the book (see the note below).</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <ul>
      <li><b>Low lung volume:</b> CC reaches the reduced FRC and the small airways close. [[K1 s. 109]]</li>
      <li><b>Increased tendency to atelectasis.</b> [[K1 s. 109]]</li>
      <li><b>Positive-pressure ventilation</b> alters intrathoracic pressure: right ventricular preload falls, pulmonary capillary dynamics change, and West zone 1 appears at the lung apex. In zone 1 the alveolar pressure exceeds the pulmonary artery pressure: the alveolus is ventilated but not perfused. [[K1 s. 109]] [[K1 s. 71–72]]</li>
      <li><b>Impairment of hypoxic pulmonary vasoconstriction (HPV)</b> by volatile agents: blood cannot be diverted away from poorly ventilated alveoli. [[K1 s. 109]] [[K1 s. 99]]</li>
    </ul>
    <p>This hypoxaemia is usually managed simply: FiO₂ is increased and extrinsic PEEP is added to reduce atelectasis and increase lung volume. [[K1 s. 109]] Increasing FiO₂ improves oxygenation in regions with low V̇/Q̇. Blood perfusing an unventilated, atelectatic region (shunt) responds poorly to supplemental O₂. PEEP reopens the collapsed alveoli. [[K1 s. 65]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> In a supine patient the book's "apex" is the anterior region, which lies uppermost with respect to gravity. The posterior part of the diaphragm, rendered passive by muscle relaxant and positive pressure, moves little: ventilation shifts anteriorly while perfusion stays posterior, producing shunt posteriorly and high V̇/Q̇ anteriorly.</div>
</section>

<section class="wrap blk ders-sec" id="d26-postop">
  <h2>After surgery: pulmonary complications and prevention</h2>
  <p class="intro">Postoperative pulmonary complications (PPCs: atelectasis, bronchospasm, pneumonia, pulmonary oedema, ventilatory failure) are common in the week after surgery; underlying lung and heart disease increases the risk, and surgical and anaesthetic techniques also contribute. [[K1 s. 109]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The PPC chain: factors, mechanisms, preventive measures</h3></div>
    <div data-viz="f26_ppc"></div>
    <p class="viz-cap" aria-live="polite"><b>All pathways open.</b> The factors on the left lead through the mechanisms in the middle to the complications on the right. Select a factor, then switch on the preventive measures: which link does each one cut? [[K1 s. 109–110]]</p>
    <p class="viz-foot">Schematic map: the links follow the book's causal relationships and do not indicate magnitude [[K1 s. 108–110]].</p>
  </div>
  <div class="cols" style="margin-top:14px">
    <div class="card"><span class="tag crit">Factors</span>
      <ul style="margin-top:8px">
        <li><b>Upper abdominal and thoracic surgery:</b> highest risk. Reduced FRC, basal atelectasis and V̇/Q̇ mismatch are inevitable and often last for days; V̇/Q̇ mismatch causes hypoxaemia, and atelectasis and low volume increase the work of breathing. [[K1 s. 109]]</li>
        <li><b>Inadequate analgesia</b> (laparotomy, sternotomy, thoracotomy): coughing is ineffective and inspiration is limited; atelectasis worsens, and secretion retention and pneumonia become more likely. [[K1 s. 109]]</li>
        <li><b>Shivering on emergence:</b> increases metabolic demand while the centre's response to hypercapnia and hypoxaemia is blunted by the residual effects of anaesthetics and opioids; type 1 or type 2 respiratory failure may develop. [[K1 s. 109]]</li>
        <li><b>Inadequately reversed block:</b> early postoperative respiratory muscle weakness; hypokalaemia or hypocalcaemia from fluid shifts between body compartments and from increased mineralocorticoid activity in the stress response aggravates it. [[K1 s. 109]]</li>
      </ul>
    </div>
    <div class="card clin"><span class="tag clin">Clinical relevance · multifaceted prevention</span>
      <ul style="margin-top:8px">
        <li><b>Preoperative assessment:</b> risk stratification by type of surgery and lung disease. [[K1 s. 109]]</li>
        <li><b>Regional anaesthesia:</b> if the surgery is suitable, most of the effects of general anaesthesia on the lungs are avoided. [[K1 s. 109]]</li>
        <li><b>Laparoscopy</b> reduces the frequency of PPCs. [[K1 s. 109]]</li>
        <li><b>Low V<sub>T</sub></b> (&lt; 8 mL/kg) markedly reduces PPCs; the most effective PEEP level and the role of recruitment manoeuvres have not yet been established. [[K1 s. 109]]</li>
        <li><b>Avoiding 100% O₂:</b> prevents absorption atelectasis; even adding 20% nitrogen to the fresh gas keeps the alveoli open. [[K1 s. 109]]</li>
        <li><b>Normothermia:</b> minimises the risk of postoperative shivering. [[K1 s. 109]]</li>
        <li><b>Neuromuscular monitoring and reversal:</b> long-acting agents (e.g. pancuronium) cause respiratory failure more often than short- and intermediate-acting ones. [[K1 s. 109–110]]</li>
        <li><b>Adequate analgesia:</b> especially in upper abdominal and thoracic surgery; often a continuous local anaesthetic infusion through a thoracic epidural or paravertebral catheter. [[K1 s. 110]]</li>
      </ul>
    </div>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book's judgement on PEEP still holds: in the PROVHILO (2014) and PROBESE (2019) trials, high PEEP and recruitment manoeuvres did not reduce PPCs and increased hypotension. Residual block can be excluded only by a TOF ratio ≥ 0.9 on quantitative monitoring.</div>
</section>

<section class="wrap blk ders-sec" id="d26-p1">
  <h2>In Part I</h2>
  <p class="intro">This chapter is most often tested in MTF questions on the details of drug effects: how volatile agents affect the breathing pattern and how they rank in suppressing the CO₂ response, the exceptions of N₂O and ether, propofol's suppression of laryngeal reflexes, how ketamine differs, the four effects of opioids, histamine and cholinesterase with muscle relaxants, NSAIDs, and sparing of the diaphragm in neuraxial block. Then come the lung under anaesthesia (loss of physiological PEEP, Hagen–Poiseuille, distinguishing laryngospasm from bronchospasm, FRC and CC, absorption and compression atelectasis, HPV) and postoperative measures. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz26-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz26-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz26-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d26-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"How does general anaesthesia affect lung function? Why does the FRC fall at induction, and what are the consequences? What would you do to reduce postoperative pulmonary complications?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Set out a structure.</b> The effects fall under three headings: drugs, the lung under anaesthesia (airway devices, lung volumes, atelectasis, V̇/Q̇) and the postoperative period. [[K1 s. 107–109]]</li>
    <li><b>Drugs.</b> Volatile agents: RR increases, V<sub>T</sub> decreases, CO₂ response blunted (enflurane most, halothane least; N₂O has no effect on this response). Intravenous agents: brief stimulation, then depression and apnoea; propofol suppresses laryngeal reflexes, ketamine preserves them. Opioids: RR decreases, antitussive, histamine with morphine, chest wall rigidity. Muscle relaxants: paralysis, histamine with atracurium, suxamethonium apnoea. [[K1 s. 107]]</li>
    <li><b>Airway devices.</b> Laryngospasm (children, inhalational induction) and bronchospasm (reactive airways); loss of humidification and the HME; loss of the physiological PEEP of 3–5 cmH₂O; work of breathing through a narrow ETT by Hagen–Poiseuille (small child, weaning); mechanical dead space and the rise in V̇<sub>E</sub>. [[K1 s. 108]]</li>
    <li><b>FRC and CC.</b> Supine position (−1000 mL), relaxation of the chest wall muscles, acute abdomen, obesity, paediatric and obstetric patients. In middle age the FRC falls below the CC: airway closure, V̇/Q̇ mismatch, hypoxaemia. The FRC is the O₂ store in apnoea: semi-sitting induction, preoxygenation; lithotomy and Trendelenburg reduce the FRC further. [[K1 s. 108]] [[K1 s. 51–52, 55]]</li>
    <li><b>Atelectasis and V̇/Q̇.</b> Absorption (loss of N₂ support, O₂ and N₂O, closed airway) and compression (diaphragmatic tone, abdominal contents, pneumoperitoneum). V̇/Q̇: low volume, atelectasis, positive pressure (West zone 1), impairment of HPV by volatiles. Treatment: FiO₂ and extrinsic PEEP. [[K1 s. 108–109]]</li>
    <li><b>Postoperative period.</b> PPCs: atelectasis, bronchospasm, pneumonia, pulmonary oedema, ventilatory failure. Factors: upper abdominal and thoracic surgery, inadequate analgesia, shivering, residual block and electrolyte disturbances. [[K1 s. 109]]</li>
    <li><b>Finish with preventive measures.</b> Preoperative risk assessment, a regional technique, laparoscopy, low V<sub>T</sub>, avoiding 100% O₂, normothermia, neuromuscular monitoring and reversal, thoracic epidural or paravertebral analgesia. The most effective PEEP level and the role of recruitment manoeuvres have not yet been established. [[K1 s. 109–110]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Here the most productive drawing is the FRC and CC on a lung volume axis: three FRC columns (standing, supine and under anaesthesia), a 500 mL tidal breathing band above each, and a dashed CC line rising with age. Mark where the CC enters the tidal band, and write beside it "airway closure → V̇/Q̇ mismatch, absorption atelectasis".</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why does 100% O₂ cause atelectasis, and why does adding nitrogen to the fresh gas help? How do you resolve this trade-off during preoxygenation? Why does an ETT increase the work of breathing during spontaneous ventilation, and why is this more important in a child? Which anaesthetic agents impair HPV? If hypoxaemia develops under anaesthesia, which alveoli do FiO₂ and PEEP target? How do you exclude residual block? Why can shivering lead to respiratory failure? All the answers are in the sections above. [[K1 s. 65, 100, 107–110]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d26-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Volatile agents increase RR, decrease V<sub>T</sub> and blunt the CO₂ response in a dose-dependent manner (enflurane &gt; desflurane &gt; isoflurane &gt; sevoflurane &gt; halothane); N₂O has no effect on this response, and ether can increase V̇<sub>E</sub>. [[K1 s. 107]]</li>
    <li>Intravenous agents depress the respiratory centre after a brief stimulation, and apnoea may occur, especially with propofol; propofol suppresses laryngeal reflexes (LMA), ketamine preserves the airway reflexes and spontaneous breathing. [[K1 s. 107]]</li>
    <li>Opioids reduce RR, blunt the CO₂ response, suppress cough, and cause histamine release with morphine and, rarely, chest wall rigidity; benzodiazepines depress the centre; muscle relaxants cause paralysis, atracurium causes histamine release, suxamethonium and mivacurium cause prolonged block with low cholinesterase; NSAIDs cause bronchospasm in susceptible asthmatics; a high spinal block weakens the intercostals, while the diaphragm (C3–5) is spared. [[K1 s. 107–108]]</li>
    <li>Airway devices can trigger laryngospasm and bronchospasm, abolish humidification and the physiological PEEP of 3–5 cmH₂O, increase the work of breathing through a narrow radius (r⁴) and increase the required V̇<sub>E</sub> through mechanical dead space. [[K1 s. 108]]</li>
    <li>The FRC falls at induction (supine position, muscle relaxation, disease, patient group); in middle age the FRC falls below the CC. Low volume increases airway resistance and PVR; lithotomy and Trendelenburg reduce the FRC further. [[K1 s. 108]]</li>
    <li>Atelectasis: absorption (O₂ and N₂O, closed airway, loss of N₂ support) and compression (diaphragmatic tone, abdominal contents, pneumoperitoneum). V̇/Q̇ mismatch: low volume, atelectasis, positive pressure and West zone 1, impairment of HPV by volatiles; treatment is FiO₂ and PEEP. [[K1 s. 108–109]]</li>
    <li>PPCs are common in the week after surgery; the highest risk is in upper abdominal and thoracic surgery. Inadequate analgesia, shivering, residual block and electrolyte disturbances contribute. [[K1 s. 109]]</li>
    <li>Preventive measures: risk assessment, regional anaesthesia, laparoscopy, low V<sub>T</sub> (&lt; 8 mL/kg), avoiding 100% O₂, normothermia, neuromuscular monitoring and reversal, effective analgesia. [[K1 s. 109–110]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="26"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/25">← Chapter 25 · Ventilatory failure</a>
    <a href="#/dersler/fizyoloji/27">Next: Chapter 27 · Anatomy and function of the heart →</a>
  </nav>
</section>`,
};
