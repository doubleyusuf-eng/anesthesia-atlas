/* Fizyoloji Bölüm 7 · Alt hava yolları (K1 s. 24–29).
   Ders metni, örnek sorular ve animasyonlar bu atlas için yazılmıştır; kitaptan metin ya da şekil kopyalanmaz.
   Her bilgi [[K1 s. n]] ile İngilizce özgün sayfaya bağlanır; kitapta olmayan kısa açıklamalar "Atlas notu" olarak işaretlidir. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz07-1'] = {
  no: 1, kok: 'Consider the following statements about the tracheobronchial tree and the alveolus:', kagit: 'Paper A · physiology, Chapter 7', kaynak: '[[K1 s. 25–26]]',
  onermeler: [
    { t: 'Bronchioles are the last generation of airways that contain cartilage.', d: false, n: 'False. Bronchioles are the first generation without cartilage; the cartilaginous airways are generations 0–11. Smooth muscle is present in the bronchiolar wall. [[K1 s. 25–26]]' },
    { t: 'The conducting zone comprises generations 0–16 and has a volume of about 150 mL in a 70 kg man.', d: true, n: 'True. The volume of the conducting airways is the anatomical dead space; the last generation of the conducting zone is the terminal bronchioles (generation 16). [[K1 s. 25–26]]' },
    { t: 'The total cross-sectional area of the airways decreases with successive generations.', d: false, n: 'False. Although individual airways become narrower, their number increases so rapidly that the total cross-sectional area increases exponentially. [[K1 s. 25]]' },
    { t: 'The right main bronchus is shorter, wider and more vertical than the left main bronchus.', d: true, n: 'True. This is why inhaled foreign bodies and endotracheal tubes more often enter the right main bronchus. [[K1 s. 26]]' },
    { t: 'Surfactant is secreted by type I pneumocytes.', d: false, n: 'False. Surfactant is secreted by type II pneumocytes, which cover the remaining roughly 10% of the alveolar surface. Type I pneumocytes are extremely thin epithelial cells covering about 90% of the surface. [[K1 s. 26]]' },
  ],
};
VERI.sorular['fiz07-2'] = {
  no: 2, kok: 'Consider the following statements about the mechanics of tidal breathing:', kagit: 'Paper A · physiology, Chapter 7', kaynak: '[[K1 s. 27–29]]',
  onermeler: [
    { t: 'At rest, at the level of FRC, the intrapleural pressure is about −5 cmH₂O.', d: true, n: 'True. The outward recoil of the chest wall keeps the intrapleural pressure negative; at FRC this pressure is equal and opposite to the inward elastic recoil of the lung. [[K1 s. 27]]' },
    { t: 'In quiet breathing, expiration is brought about by contraction of the internal intercostal muscles.', d: false, n: 'False. In eupnoea expiration is passive and results from the elastic recoil of the lung. The internal intercostal muscles work in forced expiration. [[K1 s. 27]]' },
    { t: 'In quiet tidal breathing the diaphragm descends about 1–2 cm.', d: true, n: 'True. In maximal inspiration the diaphragm can descend as much as 10 cm. [[K1 s. 27]]' },
    { t: 'When gas flow stops at the end of inspiration, the alveolar pressure equals atmospheric pressure.', d: true, n: 'True. At the end of inspiration the elastic recoil is again equal and opposite to the intrapleural pressure; alveolar pressure returns to atmospheric and flow stops. [[K1 s. 27]]' },
    { t: 'When the pleural space is opened to the atmosphere, the outward recoil of the chest wall expands the lung.', d: false, n: 'False. When the intrapleural pressure equalises with atmospheric pressure, the lung yields to its own inward elastic recoil and collapses: pneumothorax. [[K1 s. 29]]' },
  ],
};
VERI.sorular['fiz07-3'] = {
  no: 3, kok: 'Consider the following statements about the non-respiratory functions of the lung:', kagit: 'Paper A · physiology, Chapter 7', kaynak: '[[K1 s. 29]]',
  onermeler: [
    { t: 'Adrenaline is largely inactivated as it passes through the lung.', d: false, n: 'False. Adrenaline, antidiuretic hormone and angiotensin II pass through the lung unchanged; noradrenaline, however, is inactivated. [[K1 s. 29]]' },
    { t: 'Angiotensin I is converted to angiotensin II in the lung by angiotensin-converting enzyme (ACE).', d: true, n: 'True. The book lists this among the most important metabolic and endocrine functions of the lung; ACE is also one of three enzymes that degrade bradykinin. [[K1 s. 29]]' },
    { t: 'Serotonin passes through the lung unchanged.', d: false, n: 'False. Serotonin is inactivated in the lung, together with noradrenaline, prostaglandins, bradykinin and acetylcholine. [[K1 s. 29]]' },
    { t: 'The persistent cough caused by ACE inhibitors is associated with an excess of bradykinin.', d: true, n: 'True. ACE is one of three enzymes that degrade bradykinin; when it is inhibited, bradykinin accumulates. This excess has also been associated with ACE-inhibitor-induced angioedema. [[K1 s. 29]]' },
    { t: 'Fentanyl and lidocaine undergo significant first-pass uptake in the lung.', d: true, n: 'True. The book lists these drugs, together with noradrenaline, as anaesthetic drugs showing significant pulmonary uptake and first-pass metabolism. For fentanyl and lidocaine this uptake is largely reversible: the lung retains the drug and releases it back into the circulation as the blood level falls (Atlas note). [[K1 s. 29]]' },
  ],
};

(function () {
  const NAV = [['d07-islev', 'Functions'], ['d07-larinks', 'Larynx and PEEP'], ['d07-agac', 'Bronchial tree'], ['d07-ileti', 'Mucociliary transport'], ['d07-brons', 'Trachea, bronchi, DLT'], ['d07-alveol', 'Alveolus'], ['d07-mekanik', 'Tidal breathing'], ['d07-metab', 'Non-respiratory functions'], ['d07-p1', 'Part I'], ['d07-p2', 'Part II'], ['d07-ozet', 'Summary']];

  SAYFALAR['dersler/fizyoloji/07'] = {
    grup: 'dersler', eyebrow: 'Physiology · Part 2 · Respiratory physiology · Chapter 7', baslik: 'Lower airways',
    lede: 'The lower airways from the larynx to the alveolus, how the lung inflates and deflates in tidal breathing, and its functions beyond gas exchange. These features have direct implications for anaesthesia. Intubation abolishes physiological PEEP and bypasses normal humidification of inspired gas. The position of the right upper lobe bronchus explains why a left-sided tube is often preferred for one-lung ventilation. [[K1 s. 24–29]]',
    html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d07-islev">
  <h2>Functions of the lung</h2>
  <p class="intro">The lung does not only exchange gas: besides its respiratory functions it also takes part in acid–base balance, defence and metabolism. [[K1 s. 24]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Respiratory and non-respiratory functions</h3></div>
    <div data-viz="f07_islev"></div>
    <p class="viz-cap" aria-live="polite"><b>Two groups of functions.</b> On the left, four respiratory functions that serve gas exchange; on the right, four non-respiratory functions. Tap a box to see what the function involves and where the atlas covers it. [[K1 s. 24]]</p>
  </div>
  <p>Surfactant synthesis is counted among the respiratory functions and appears again in the synthesis list of the non-respiratory functions. Defence and the metabolic–endocrine functions are covered at the end of the chapter, and the vascular functions (pulmonary circulation) in Chapter 23. [[K1 s. 24, 29]]</p>
</section>

<section class="wrap blk ders-sec" id="d07-larinks">
  <h2>Larynx and physiological PEEP</h2>
  <p class="intro">The lower airways consist of the larynx and the tracheobronchial tree; the vocal cords close slightly in expiration, creating a small “physiological” PEEP, and intubation abolishes it. [[K1 s. 24]]</p>
  <div class="viz"><div data-viz="f07_peep"></div></div>
  <p>In inspiration the cords are abducted and resistance to inward flow falls. In expiration slight adduction increases resistance and creates a positive end-expiratory pressure (PEEP) of 3–4 cmH₂O. This pressure is important for phonation and coughing; by maintaining positive pressure in the small airways and alveoli it prevents alveolar collapse and sustains the functional residual capacity (FRC). [[K1 s. 24]]</p>
  <p><b>Clinical relevance: PEEP.</b> In the intubated patient the cords cannot adduct in expiration because of the tube; physiological PEEP is lost, and atelectasis and ventilation–perfusion (V̇/Q̇) mismatch may develop. It is therefore common to apply extrinsic PEEP (PEEPe) at a physiological level (3–5 cmH₂O) to preserve FRC. [[K1 s. 24]]</p>
  <p>The cost: PEEP raises intrathoracic pressure, the external pressure on the veins narrows them and venous return falls. In the few situations in which a rise in venous pressure has clinical consequences, withholding PEEPe can be advantageous: in raised intracranial pressure (ICP), drainage of the cerebral venous sinuses becomes more difficult and ICP rises further; in tonsillectomy, bleeding from the tonsillar bed increases and obscures the surgeon’s view. [[K1 s. 24]]</p>
</section>

<section class="wrap blk ders-sec" id="d07-agac">
  <h2>The tracheobronchial tree: 23 generations, two zones</h2>
  <p class="intro">The tracheobronchial tree is made of airways that narrow with each division: generations 0–16 only conduct air, and the last generations exchange gas. [[K1 s. 25]]</p>
  <div class="viz"><div data-viz="f07_agac"></div></div>
  <p>Between the trachea and the alveoli 23 generations are most often counted; some studies report up to 28 in humans. Although individual airways become narrower, their number increases so rapidly that the total cross-sectional area grows exponentially. [[K1 s. 25]]</p>
  <p>The conducting zone (generations 0–16) carries air from the larynx to the respiratory zone and takes no part in gas exchange; in a 70 kg man its volume is about 150 mL: the anatomical dead space. The resting volume of the respiratory zone (generations 17–23) is about 3000 mL. [[K1 s. 25]]</p>
</section>

<section class="wrap blk ders-sec" id="d07-ileti">
  <h2>Mucociliary transport and humidification</h2>
  <p class="intro">The epithelium of the conducting zone traps particles and microorganisms in mucus and carries them upwards with cilia: the mucociliary transport system (mucociliary escalator). [[K1 s. 25]]</p>
  <div class="viz"><div data-viz="f07_silya"></div></div>
  <p>The first generations are lined by ciliated pseudostratified columnar epithelium with goblet cells scattered among the cells. Mucus from the goblet cells covers the epithelium; the cilia, beating in coordination, push it towards the oropharynx, where it is swallowed or expectorated as sputum. The system protects the lung from microorganisms and particles and prevents mucus accumulating in the lower airways. [[K1 s. 25]]</p>
  <p><b>Clinical relevance: humidification.</b> Endotracheal and tracheostomy tubes bypass the upper airway; the inspired gas cannot be warmed and humidified normally. Cold, dry gas increases mucus viscosity and impairs mucociliary transport: mucus accumulates in the lower airways, the risk of pulmonary infection rises and microatelectasis develops. In surgery a heat and moisture exchanger (HME) is usually used, and in intensive care a heated water-bath humidifier. [[K1 s. 24]]</p>
</section>

<section class="wrap blk ders-sec" id="d07-brons">
  <h2>Trachea, bronchi and the double-lumen tube</h2>
  <p class="intro">The airway wall changes across the generations (C-shaped rings in the trachea, cartilage plates in the bronchi, only smooth muscle in the bronchioles); the different shape of the right and left bronchial trees also determines the choice of tube. [[K1 s. 25–26]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Trachea to bronchiole: wall, lobes and distances</h3></div>
    <div data-viz="f07_brons"></div>
    <p class="viz-cap" aria-live="polite"><b>Anterior view.</b> The trachea extends from C6 to T4/5; the right upper lobe bronchus is 2 cm from the carina and the division of the left main bronchus is 5 cm away. Tap a structure to see its wall structure and the numbers of lobes and segments. [[K1 s. 25–26]]</p>
  </div>
  <p>The trachea begins at the lower border of the cricoid cartilage (C6) and divides at the carina (T4/5). The trachealis muscle closes the posterior gap of the C-shaped cartilage rings that support its anterior and lateral walls; the rings prevent the trachea from collapsing in excessive inspiratory effort accompanied by high negative airway pressure. Because the right main bronchus is shorter, wider and more vertical than the left, inhaled foreign bodies and endotracheal tubes enter the right more often. [[K1 s. 25–26]]</p>
  <p>The right lung has 3 lobes (upper, middle, lower) and 10 bronchopulmonary segments (3 + 2 + 5), and the left has 2 lobes and 9 segments (upper 5, lower 4). The lingula (Latin for “little tongue”) is part of the left upper lobe and is regarded as the remnant of a left middle lobe lost in evolution. [[K1 s. 26]]</p>
  <p>In the segmental and subsegmental bronchi a layer of smooth muscle surrounds the epithelium, and irregular cartilage plates prevent collapse. Bronchioles are the first generation without cartilage; their smooth muscle regulates gas flow by contracting or relaxing. The terminal bronchioles are the last (16th) generation of the conducting zone. [[K1 s. 26]]</p>
  <p>Bronchodilatation occurs with sympathetic activity, as in exercise: resistance falls and more ventilation is provided when O₂ demand rises; bronchodilator drugs include β₂ agonists and anticholinergics. Bronchoconstriction is triggered by the parasympathetic system, histamine, cold air, noxious chemicals and other factors. At rest, when the gas flow velocity falls, particles settle onto the mucus and are carried away from the respiratory zone by the cilia. [[K1 s. 26]]</p>
  <p><b>Clinical relevance: the double-lumen tube.</b> In one-lung ventilation, even for some right thoracic operations, left-sided double-lumen endotracheal tubes (DLETTs) are often preferred: the cuff of a wrongly positioned right-sided tube can occlude the right upper lobe bronchus, which arises very close to the carina. Right-sided tubes have a side hole for the right upper lobe, but the position of this bronchus varies between individuals; the position of the tube and of the right upper lobe bronchus must be checked by fibreoptic bronchoscopy. [[K1 s. 26]]</p>
  <div class="viz"><div data-viz="f07_cift"></div></div>
</section>

<section class="wrap blk ders-sec" id="d07-alveol">
  <h2>The respiratory zone and the alveolus</h2>
  <p class="intro">At the end of the tree about 300 million alveoli form a surface of about 70 m² for gas exchange, in places only 200 nm thick. [[K1 s. 26–27]]</p>
  <div class="viz"><div data-viz="f07_alveol"></div></div>
  <p>The respiratory bronchioles are mainly conducting airways, but alveoli scattered along their walls take part in gas exchange. The bronchioles divide into alveolar ducts, alveolar sacs and alveoli. The alveoli are the last generation of the tree, and each is surrounded by a capillary network from the pulmonary circulation. [[K1 s. 26]]</p>
  <p>The extremely thin type I pneumocytes cover about 90% of the alveolar surface and allow efficient gas exchange. Type II pneumocytes, which are secretory cells, cover the remaining 10% and coat the surface with pulmonary surfactant. Alveolar macrophages, derived from monocytes, are found in the alveolar septa and the lung interstitium and phagocytose particles that escape the mucociliary system. [[K1 s. 26–27]]</p>
  <p>The alveolar–capillary barrier has three layers: type I pneumocytes, the extracellular matrix and the pulmonary capillary endothelium. Although thin, it is very strong thanks to the type IV collagen in the matrix; it is permeable to small gas molecules such as O₂, CO₂, carbon monoxide, nitrous oxide (N₂O) and volatile anaesthetics (diffusion: Chapter 10). Its functions: efficient gas exchange, preventing gas bubbles from entering the circulation and blood from entering the alveolus, and limiting transudation of water. [[K1 s. 27]]</p>
</section>

<section class="wrap blk ders-sec" id="d07-mekanik">
  <h2>Tidal breathing and pneumothorax</h2>
  <p class="intro">When the airtight thoracic cage expands, the intrapleural pressure becomes more negative and expands the lung; air enters when the alveolar pressure falls below atmospheric, whereas quiet expiration is passive. [[K1 s. 27–28]]</p>
  <div class="viz"><div data-viz="f07_mekanik"></div></div>
  <p><b>Muscles.</b> In quiet breathing (eupnoea) the main inspiratory muscle is the diaphragm: it descends 1–2 cm in quiet breathing and as much as 10 cm in maximal inspiration, increasing the vertical dimension of the lung. The external intercostals, which assist deep inspiration, increase the anteroposterior diameter of the thoracic cage; the book calls this the “bucket handle” mechanism. In eupnoea expiration is passive, due to the elastic recoil of the lung, and the internal intercostals work in forced expiration. With extra effort the accessory muscles come into play: sternocleidomastoid and scalenes in inspiration, abdominal muscles in expiration. [[K1 s. 27]]</p>
  <p><b>Rest.</b> The visceral pleura covers the lung and the parietal pleura adheres to the chest wall; a few millilitres of pleural fluid between them minimise friction. Because the chest wall recoils outwards, the intrapleural pressure (Ppl) is about −5 cmH₂O; the stretched elastic fibres, in turn, pull the lung inwards (Pel). At FRC the two are equal and opposite, the alveolar pressure (PA) equals atmospheric pressure (PB) and there is no flow. [[K1 s. 27]]</p>
  <p><b>Inspiration and expiration.</b> The book regards the airtightness of the thoracic cage as perhaps the most important aspect of lung mechanics: when thoracic volume increases, Ppl falls to −8 cmH₂O, overcomes the elastic recoil and the lung expands. PA falls below atmospheric and air flows in; the stretched fibres increase Pel, and at the end of inspiration Pel is again equal and opposite to Ppl, PA = PB and flow stops. In expiration the muscles relax, the thoracic cage and diaphragm return to their resting position and Ppl returns to −5; as the elastic fibres return the volume to FRC, PA exceeds PB and air flows out until PA again equals PB. [[K1 s. 27–28]]</p>
  <p><b>Compliance and transpulmonary pressure.</b> Tidal volume depends on compliance (change in volume per unit change in pressure; Chapter 20): a 3 cmH₂O fall in Ppl produces a tidal volume (VT) of about 500 mL in a normal lung, and much less in acute respiratory distress syndrome (ARDS). The book notes that this account is simplified: the tendency of the lung to inflate or deflate is determined by the transpulmonary pressure, the difference between alveolar and intrapleural pressures. [[K1 s. 27–28]]</p>
  <p><b>Clinical relevance: pneumothorax.</b> If the pleural space gains a connection with the atmosphere (penetrating trauma, rupture of a bulla), the negative Ppl draws air in. Because Ppl now equals PB, the lung yields to its own inward elastic recoil and collapses; try the <b>Pneumothorax</b> button in the model. [[K1 s. 29]]</p>
  <div class="note plain"><b>Atlas note: bucket handle and pump handle.</b> The anteroposterior diameter is actually increased by the pump-handle movement of the upper ribs; the bucket-handle movement mentioned in the book enlarges the lateral (transverse) diameter with the lower ribs. The external intercostals contribute to both movements by elevating the ribs. [[K1 s. 27]]</div>
  <div class="note plain"><b>Atlas note: Figure 7.3.</b> In the book’s figure the muscles in inspiration are mislabelled as “internal” intercostals; inspiration is assisted by the external intercostals. The Pel of +5 in panel (d) is also inconsistent: for PA to exceed PB, Pel stays above +5 throughout expiration and returns to +5 only at FRC. [[K1 s. 28]]</div>
</section>

<section class="wrap blk ders-sec" id="d07-metab">
  <h2>Non-respiratory functions of the lung</h2>
  <p class="intro">Because almost the whole cardiac output passes through the lung, it is a filter that processes circulating substances; its large surface exposed to the external environment also makes it an organ of defence. [[K1 s. 29]]</p>
  <div class="viz"><div data-viz="f07_filtre"></div></div>
  <p>The lung inactivates noradrenaline, serotonin, prostaglandins, bradykinin and acetylcholine; adrenaline, antidiuretic hormone and angiotensin II pass through unchanged. Angiotensin-converting enzyme (ACE) converts angiotensin I to II and is one of three enzymes that degrade bradykinin: with ACE inhibitors, accumulating bradykinin can cause a persistent cough and has been associated with ACE-inhibitor-induced angioedema. Lidocaine, fentanyl and noradrenaline undergo significant pulmonary uptake and first-pass metabolism. [[K1 s. 29]]</p>
  <p>The lung also synthesises surfactant, nitric oxide and heparins; it synthesises, stores and releases pro-inflammatory mediators such as histamine, eicosanoids, endothelin, platelet-aggregating factor and adenosine. [[K1 s. 29]]</p>
  <p><b>Defence.</b> The alveolar surface to be protected is about 70 m²; the book compares it with the surface of the skin (2 m²) and the gut (300 m²). Defence mechanisms: filtration of inspired air, mucociliary transport, alveolar macrophages and immunoglobulin A secretion; the upper airway reflexes, cough and sneeze, also play an important role. [[K1 s. 29]]</p>
  <div class="note plain"><b>Atlas note.</b> The 300 m² given for the gut is an old estimate; newer morphometric measurements have found the inner surface of the digestive tract to be about 32 m² (Helander and Fändriks, 2014). This does not change the conclusion that the surface of the lung in contact with the external environment is much larger than that of the skin. [[K1 s. 29]]</div>
</section>

<section class="wrap blk ders-sec" id="d07-p1">
  <h2>In Part I</h2>
  <p class="intro">For MTF, study this chapter especially through numbers and distinctions: generation boundaries and dead space volume, where the cartilage ends, the difference between the right and left main bronchi, the distance of the right upper lobe bronchus from the carina, intrapleural pressure at rest and in inspiration, and the substances that pass through the lung unchanged or are inactivated. The questions below were written for this atlas; the explanation of each statement is linked to its page in the book.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz07-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz07-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz07-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d07-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>“How does the lung inflate and deflate during tidal breathing? Describe the forces acting on the lung at rest. What happens if there is a penetrating wound of the chest wall?”</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Muscles.</b> The diaphragm is the main muscle of quiet breathing (it descends 1–2 cm, up to 10 cm at maximum); the external intercostals assist in deep inspiration. Expiration is passive; in forced expiration the internal intercostals and abdominal muscles work, and in extra inspiratory effort the sternocleidomastoid and scalenes. [[K1 s. 27]]</li>
    <li><b>Pleura and the forces at rest.</b> Visceral and parietal pleura, with a few mL of fluid between them. The chest wall recoils outwards: Ppl ≈ −5 cmH₂O. The lung recoils inwards: Pel. At FRC the two are equal and opposite; PA = PB, no flow. [[K1 s. 27]]</li>
    <li><b>Inspiration.</b> The airtight thoracic cage expands and Ppl falls from −5 to −8 cmH₂O; PA falls below atmospheric and air flows in. Pel rises, becomes equal and opposite to Ppl at the end of inspiration, and flow stops. [[K1 s. 27]]</li>
    <li><b>Compliance.</b> The same 3 cmH₂O change in Ppl produces a volume of about 500 mL in a normal lung and much less in ARDS. [[K1 s. 28]]</li>
    <li><b>Expiration.</b> The muscles relax and Ppl returns to −5 cmH₂O; elastic recoil returns the volume to FRC. Air flows out as long as PA > PB, and flow stops when PA = PB. [[K1 s. 28]]</li>
    <li><b>More accurate language: transpulmonary pressure.</b> The pressure difference between the alveolus and the intrapleural space; it determines the tendency of the lung to inflate or deflate. [[K1 s. 27]]</li>
    <li><b>Clinical link: pneumothorax.</b> When a connection with the atmosphere opens, the negative Ppl draws in air, Ppl = PB and the lung collapses under its own elastic recoil. [[K1 s. 29]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Here a simple sketch of the thoracic cage, pleural space and lung is enough. For the four phases write Ppl, Pel and PA: rest (−5, +5, 0), early inspiration (−8, +5, PA < 0), end-inspiration (−8, +8, 0) and expiration (Ppl back to −5, Pel still high, PA > 0). [[K1 s. 27–28]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why is the intrapleural pressure negative? Which muscles work in quiet and in forced expiration? Why does the same effort produce a smaller tidal volume in ARDS? How does intubation abolish physiological PEEP, and what is the cost of PEEPe? The answers are in the sections above. [[K1 s. 24–29]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d07-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Larynx: abduction in inspiration, slight adduction in expiration and a physiological PEEP of 3–4 cmH₂O. It is lost with intubation; 3–5 cmH₂O of PEEPe preserves FRC but may reduce venous return (raised ICP, tonsillectomy). [[K1 s. 24]]</li>
    <li>23 generations: conducting zone 0–16 (anatomical dead space ≈ 150 mL), respiratory zone 17–23 (≈ 3000 mL at rest); the total cross-sectional area increases exponentially. [[K1 s. 25]]</li>
    <li>Cartilaginous airways 0–11; bronchioles are the first generation without cartilage, and the terminal bronchioles are the end of the conducting zone. [[K1 s. 25–26]]</li>
    <li>Trachea from C6 to T4/5; the right main bronchus is short, wide and vertical. Right: 3 lobes and 10 segments; left: 2 lobes and 9 segments. The right upper lobe bronchus is 2 cm from the carina and the left main bronchus divides 5 cm away: a left-sided double-lumen tube is often preferred, and its position is confirmed with a fibreoptic scope. [[K1 s. 25–26]]</li>
    <li>Mucociliary transport: goblet cell mucus and cilia. Cold, dry gas impairs it; an HME or a heated humidifier is used. [[K1 s. 24–25]]</li>
    <li>Alveolus: ≈ 300 million, ≈ 70 m². Type I covers 90% of the surface, type II 10% and makes surfactant; macrophages. The barrier has three layers, 200 nm at its thinnest, type IV collagen. [[K1 s. 26–27]]</li>
    <li>At rest Ppl −5 and Pel +5 cmH₂O, PA = PB; in inspiration Ppl −8; quiet expiration is passive. In pneumothorax Ppl = PB and the lung collapses. [[K1 s. 27–29]]</li>
    <li>The lung inactivates noradrenaline, serotonin, prostaglandins, bradykinin and acetylcholine; adrenaline, ADH and angiotensin II pass through unchanged; ACE converts angiotensin I to II. Lidocaine, fentanyl and noradrenaline are significantly taken up in the lung. [[K1 s. 29]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="7"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/06">← Chapter 6 · Upper airways</a>
    <a href="#/dersler/fizyoloji/08">Next: Chapter 8 · Oxygen transport →</a>
  </nav>
</section>`,
  };
})();
