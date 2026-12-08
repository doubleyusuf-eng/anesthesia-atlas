/* Fizyoloji Bölüm 24 · Oksijen toksisitesi (K1 İngilizce baskı s. 102–103).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fiz24.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz24-1'] = {
  no: 1, kok: 'Regarding oxygen toxicity:', kagit: 'Paper A · physiology, Chapter 24', kaynak: '[[K1 s. 102–103]]',
  onermeler: [
    { t: 'Central nervous system toxicity is known as the Lorrain Smith effect.', d: false, n: 'False. CNS toxicity is called the Paul Bert effect; the Lorrain Smith effect is the name for pulmonary toxicity (the book spells the name \'Lorraine\', Atlas note). [[K1 s. 102]]' },
    { t: 'In the premature neonate, pulmonary toxicity of O₂ causes bronchopulmonary dysplasia.', d: true, n: 'True. In older children and adults, pulmonary toxicity instead appears as absorption atelectasis and ARDS. [[K1 s. 102]]' },
    { t: 'Retrolental fibroplasia is another name for retinopathy of prematurity.', d: true, n: 'True. The toxic effect of O₂ on the retina in the neonate causes retrolental fibroplasia, i.e. retinopathy of prematurity (ROP). [[K1 s. 102]]' },
    { t: 'Breathing hyperbaric O₂ can cause seizures and loss of consciousness.', d: true, n: 'True. This is CNS toxicity (Paul Bert effect). Because loss of consciousness underwater has severe consequences, divers are particularly susceptible to this toxicity. [[K1 s. 102–103]]' },
    { t: 'The risk of toxicity increases with the inspired O₂ pressure and is independent of the duration of exposure.', d: false, n: 'False. The risk increases as the inspired O₂ partial pressure rises and as the duration of exposure lengthens; the two factors together determine it. [[K1 s. 102]]' },
  ],
};
VERI.sorular['fiz24-2'] = {
  no: 2, kok: 'Regarding the O₂ molecule, reactive oxygen species (ROS) and antioxidants:', kagit: 'Paper A · physiology, Chapter 24', kaynak: '[[K1 s. 102]]',
  onermeler: [
    { t: 'Hydrogen peroxide is not a reactive oxygen species because it has no unpaired electrons.', d: false, n: 'False. The book lists H₂O₂ among the ROS together with the superoxide anion and the hydroxyl radical. H₂O₂ is not a free radical but it is a reactive intermediate; in the presence of iron it can be converted to the hydroxyl radical (Atlas note). [[K1 s. 102]]' },
    { t: 'Reduction of O₂ to two molecules of water requires four electrons, and O₂ accepts these electrons one at a time.', d: true, n: 'True. O₂ passes through a different oxidation state with each electron it accepts; the known intermediates are the superoxide anion, hydrogen peroxide and the hydroxyl radical. [[K1 s. 102]]' },
    { t: 'Ascorbic acid (vitamin C) is one of the most important endogenous antioxidant systems of the body.', d: false, n: 'False. Vitamin C is an exogenous antioxidant obtained from the diet. The most important endogenous systems are the glutathione, catalase and superoxide dismutase systems. [[K1 s. 102]]' },
    { t: 'The consumption of O₂ by phagocytes while they synthesise ROS and release them into the phagosome is called the respiratory burst.', d: true, n: 'True. Neutrophils and macrophages kill the bacteria they phagocytose by synthesising ROS and releasing them into the phagosome; the O₂ consumption in this process is the respiratory burst. [[K1 s. 102]]' },
    { t: 'Because the unpaired electrons of O₂ are highly reactive, O₂ does not need metal ions to accept electrons.', d: false, n: 'False. The unpaired electrons of O₂ are only weakly reactive; O₂ needs the help of metal ions (such as those in metalloproteins) to be able to accept electrons. In the electron transport chain, cytochrome c oxidase (Complex IV) does this job. [[K1 s. 102]]' },
  ],
};
VERI.sorular['fiz24-3'] = {
  no: 3, kok: 'Regarding the safe O₂ limit, intensive care and bleomycin:', kagit: 'Paper A · physiology, Chapter 24', kaynak: '[[K1 s. 102–103]]',
  onermeler: [
    { t: 'An inspired O₂ partial pressure below 50 kPa is considered safe.', d: true, n: 'True. At atmospheric pressure this limit corresponds to an FiO₂ of 50%. The risk increases as the inspired O₂ pressure rises and as the duration lengthens. [[K1 s. 102]]' },
    { t: 'A decrease in lung function has been shown in healthy volunteers after breathing 100% O₂ for 24 hours.', d: true, n: 'True. After 48 hours of exposure to 100% O₂, early signs of ARDS may develop; however, the exposure time and FiO₂ required for toxicity vary markedly from patient to patient. [[K1 s. 103]]' },
    { t: 'In a hypoxaemic patient, FiO₂ should not be raised above 0.5 to avoid O₂ toxicity.', d: false, n: 'False. Guidelines recommend keeping FiO₂ below 50% whenever possible and, if a higher FiO₂ is needed, shortening the duration of exposure; but a high concentration of O₂ is never withheld from a hypoxaemic patient for fear of toxicity. [[K1 s. 103]]' },
    { t: 'If a patient who has received bleomycin absolutely requires O₂, titrate it to a target SaO₂ of 88–92%.', d: true, n: 'True. These patients carry an alert card. Avoid O₂ if possible. If needed, titrate it to a target SaO₂ of 88–92%. [[K1 s. 103]]' },
    { t: 'Bleomycin chelates iron; the bleomycin–iron complex reacts with O₂ to form ROS that cleave DNA.', d: true, n: 'True. The ROS formed are superoxide and the hydroxyl radical (Atlas note: the book uses \'hydroxide\' for the hydroxyl radical). The link between bleomycin and O₂-related lung injury is nevertheless controversial and the mechanism is not fully resolved. [[K1 s. 103]]' },
  ],
};

const D24_NAV = [
  ['d24-tanim', 'Target organs'], ['d24-ros', 'O₂ and ROS'], ['d24-antioks', 'Antioxidants'],
  ['d24-yarar', 'Useful ROS'], ['d24-doz', 'How much O₂?'], ['d24-bleo', 'Bleomycin'],
  ['d24-p1', 'Part I'], ['d24-p2', 'Part II'], ['d24-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/24'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 2 · Respiratory physiology · Chapter 24', baslik: 'Oxygen toxicity',
  lede: 'O₂ breathed at a high partial pressure can be harmful. This chapter covers the target organs, the reactive oxygen species that cause the damage and the defence against them, the safe limit, practice in intensive care and the relationship with bleomycin. [[K1 s. 102–103]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D24_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d24-tanim">
  <h2>What is oxygen toxicity?</h2>
  <p class="intro">Breathing O₂ at a high partial pressure can damage many organs; the three most often affected are the central nervous system (CNS), the lungs and the retina. [[K1 s. 102]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Three target organs, three clinical presentations</h3></div>
    <div data-viz="f24_organlar"></div>
    <p class="viz-cap">Tap an organ to highlight the name and clinical features of the toxicity affecting it. [[K1 s. 102]]</p>
    <p class="viz-foot">The silhouette is schematic.</p>
  </div>
  <div class="blk-body">
    <p>CNS toxicity (the <b>Paul Bert effect</b>) causes seizures and loss of consciousness when hyperbaric O₂ is breathed. Pulmonary toxicity (the <b>Lorrain Smith effect</b>) varies with age: bronchopulmonary dysplasia in the premature neonate; absorption atelectasis and acute respiratory distress syndrome (ARDS) in older children and adults. In the retina of the neonate, retrolental fibroplasia, i.e. retinopathy of prematurity (ROP), develops. [[K1 s. 102]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book writes "Lorraine Smith"; the Scottish pathologist who described pulmonary toxicity in 1899 was named James Lorrain Smith.</div>
</section>

<section class="wrap blk ders-sec" id="d24-ros">
  <h2>The O₂ molecule and reactive oxygen species</h2>
  <p class="intro">Toxicity arises from the particular structure of the O₂ molecule: as O₂ is reduced to water it accepts four electrons one at a time, and reactive intermediates form along the way. [[K1 s. 102]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Four electrons to O₂: the intermediate steps and escape</h3></div>
    <div data-viz="f24_elektron"></div>
    <p class="viz-cap" aria-live="polite">Use Next to add electrons to O₂ one at a time. In the "Free" view the intermediates escape to targets; in the "At Complex IV" view the electrons are transferred at the metal centre. [[K1 s. 102]]</p>
    <p class="viz-foot">The proton balances and the retention of intermediates at Complex IV are atlas additions. The drawings are schematic; the dot is an unpaired electron.</p>
  </div>
  <div class="blk-body">
    <p>Each of the two oxygen atoms in O₂ has an unpaired electron in its outer shell; this is what makes O₂ <b>paramagnetic</b>. Molecules carrying unpaired electrons (<b>free radicals</b>) are usually very reactive; those of O₂ are only weakly reactive, and O₂ needs metal ions (e.g. those in metalloproteins) to accept electrons. At the end of the electron transport chain, this transfer is carried out by the copper-containing <b>cytochrome c oxidase (Complex IV)</b>, and water is formed. [[K1 s. 102]]</p>
    <p>On the pathway O₂ → 2 H₂O the known intermediates are the <b>superoxide anion (O₂•⁻)</b>, <b>hydrogen peroxide (H₂O₂)</b> and the <b>hydroxyl free radical (OH•)</b>; together they are called <b>reactive oxygen species (ROS)</b>. ROS are also formed by ionising radiation. Toxicity is thought to result from the damage ROS do to nucleic acids, fatty acids, amino acids and enzymes containing sulphydryl groups. [[K1 s. 102]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> H₂O₂ has no unpaired electron, so it is not a free radical. Even so, it crosses membranes easily and, in the presence of Fe²⁺, is converted to the hydroxyl radical, the most reactive ROS (the Fenton reaction).</div>
</section>

<section class="wrap blk ders-sec" id="d24-antioks">
  <h2>The body's antioxidant defence</h2>
  <p class="intro">Antioxidant systems clear ROS; in periods of oxidative stress ROS overwhelm these systems and cell damage develops. [[K1 s. 102]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Production and clearance: when is the balance lost?</h3></div>
    <div data-viz="f24_denge"></div>
    <p class="viz-cap" aria-live="polite">Increase FiO₂ and the additional sources, and switch off the defences: when production exceeds clearance, excess ROS reach the targets and damage accumulates. [[K1 s. 102]]</p>
    <p class="viz-foot">A schematic model; the units are arbitrary. The capacities were chosen so that overflow begins just above the 50 kPa limit (FiO₂ ≈ 0.6) [[K1 s. 102]]. SOD converts superoxide to H₂O₂, and catalase and glutathione convert H₂O₂ to water (atlas addition); the model draws the three as filters.</p>
  </div>
  <div class="blk-body">
    <p><b>Exogenous</b> antioxidants are obtained from the diet; an example is ascorbic acid (vitamin C). The body has many <b>endogenous</b> systems against oxidative stress; the most important are the <b>glutathione</b>, <b>catalase</b> and <b>superoxide dismutase (SOD)</b> systems. [[K1 s. 102]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d24-yarar">
  <h2>Does the body benefit from ROS?</h2>
  <p class="intro">Yes: despite their potential toxicity, ROS are also necessary for the normal functioning of the body. [[K1 s. 102]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Two cells, two jobs</h3></div>
    <div data-viz="f24_yarar"></div>
    <p class="viz-cap">The phagocyte is on the left and the thyroid follicular cell on the right; the arrows show the path followed by O₂ and ROS. [[K1 s. 102]]</p>
    <p class="viz-foot">The cell drawings are schematic.</p>
  </div>
  <div class="blk-body">
    <p>Neutrophils and macrophages kill the bacteria they phagocytose by synthesising ROS and releasing them into the phagosome; the O₂ consumption in this process is called the <b>respiratory burst</b>. Thyroid follicular cells synthesise H₂O₂ and use it to oxidise iodide anions (I⁻) to iodine (I₂) (Chapter 81). [[K1 s. 102]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d24-doz">
  <h2>How much oxygen is harmful?</h2>
  <p class="intro">The risk increases as the inspired O₂ partial pressure rises and as the duration of exposure lengthens; <b>below 50 kPa</b> (FiO₂ 50% at atmospheric pressure) is considered safe. [[K1 s. 102]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Inspired O₂ pressure: FiO₂, ambient pressure and time</h3></div>
    <div data-viz="f24_doz"></div>
    <p class="viz-cap" aria-live="polite">Change FiO₂, the duration and, in the Diving view, the depth; select a preset to load the values from the book. [[K1 s. 102–103]]</p>
    <p class="viz-foot">Inspired O₂ = FiO₂ × ambient pressure, without subtracting water vapour pressure [[K1 s. 102]]; sea level is 101.3 kPa [[K1 s. 77]], and under water the pressure rises by 100 kPa for every 10 m [[K1 s. 434]]. The risk shading and the 101.3 kPa (hyperbaric) line are schematic, not thresholds. 13.7 m and 5.5 m are only the depths at which 50 kPa is exceeded; the limit used in diving is ≈ 140 kPa (atlas addition).</p>
  </div>
  <div class="blk-body">
    <p>Divers are particularly susceptible to CNS toxicity: they breathe gas at hyperbaric pressure and the consequences of loss of consciousness underwater are severe. They therefore calculate their maximum O₂ exposure times according to the depth of the dive and the total time spent underwater. [[K1 s. 103]]</p>
  </div>
  <div class="card clin" style="margin-top:14px">
    <span class="tag clin">Clinical relevance · intensive care and oxygenation</span>
    <p style="margin-top:8px">In healthy volunteers, a decrease in lung function can be seen after 24 hours of 100% O₂ and early signs of ARDS after 48 hours. However, the exposure time and FiO₂ required for toxicity vary markedly from patient to patient. [[K1 s. 103]]</p>
    <ul style="margin-top:8px">
      <li>Most intensive care guidelines recommend keeping FiO₂ <b>below 50%</b> where possible; if a higher FiO₂ is needed, the <b>duration is minimised</b>. [[K1 s. 103]]</li>
      <li>In a hypoxaemic patient, a high concentration of O₂ is <b>never withheld</b> for fear of toxicity. [[K1 s. 103]]</li>
      <li>In anaesthesia, 100% O₂ is avoided: when the N₂ that keeps the alveolus open is washed out, the gas behind small airways that close is absorbed into the blood and the alveolus collapses (absorption atelectasis, Chapter 26). [[K1 s. 108–109]]</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="d24-bleo">
  <h2>Bleomycin and oxygen toxicity</h2>
  <p class="intro">In a patient who has received bleomycin and later needs supplemental O₂ (e.g. pneumonia, general anaesthesia), the risk of rapidly developing, life-threatening pulmonary fibrosis appears to be increased; for this reason O₂ is restricted. [[K1 s. 103]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Bleomycin, iron and O₂: step by step</h3></div>
    <div data-viz="f24_bleomisin"></div>
    <p class="viz-cap" aria-live="polite">Follow the steps to see how the bleomycin–iron complex generates ROS. In the final step, use the SaO₂ slider to find the target range. [[K1 s. 103]]</p>
    <p class="viz-foot">The molecule, DNA and lung drawings are schematic. The link in step 5, "supplemental O₂ → more ROS", is in the book only a possible explanation, not a proven mechanism. [[K1 s. 103]]</p>
  </div>
  <div class="blk-body">
    <p>Bleomycin is a chemotherapy drug used in Hodgkin lymphoma and testicular carcinoma; its most serious side effect is pulmonary fibrosis, which usually develops in the first 6 months of treatment. Patients who have received this drug carry an <b>alert card</b>. Avoid O₂ if possible. If it is absolutely necessary, titrate it to an <b>SaO₂ of 88–92%</b>. [[K1 s. 103]]</p>
    <p>The link between bleomycin and O₂-related lung injury is controversial and the mechanism is not fully resolved. What is known is that bleomycin acts by chelating iron: the bleomycin–iron complex reacts with O₂ and produces ROS (superoxide and the hydroxyl radical) that cleave DNA. It is quite possible that the O₂ given leads to excess ROS that overwhelm the protective mechanisms. [[K1 s. 103]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book lists these ROS as "superoxide and hydroxide"; the correct term is the hydroxyl radical (OH•). The hydroxide ion (OH⁻) carries no unpaired electron and is not a ROS.</div>
</section>

<section class="wrap blk ders-sec" id="d24-p1">
  <h2>In Part I</h2>
  <p class="intro">In this short chapter, the points to remember for MTF are: the Paul Bert and Lorrain Smith effects, how pulmonary toxicity presents at different ages, the list of ROS (including H₂O₂), the four-electron rule, exogenous and endogenous antioxidants, the respiratory burst, the 50 kPa limit, the findings at 24 and 48 hours, the principle of not withholding O₂ in hypoxaemia, and an SaO₂ of 88–92% with bleomycin. The questions below were written for this atlas; the explanation of each statement is linked to its page in the book.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz24-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz24-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz24-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d24-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"What is oxygen toxicity and how does it arise? How do you take it into account in your anaesthesia and intensive care practice?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition and target organs.</b> The harmful effects of O₂ breathed at a high partial pressure. CNS (Paul Bert; seizures and loss of consciousness with hyperbaric O₂), lung (Lorrain Smith; bronchopulmonary dysplasia in premature neonates, absorption atelectasis and ARDS in older children and adults), retina (retrolental fibroplasia, i.e. ROP). [[K1 s. 102]]</li>
    <li><b>Structure of the molecule.</b> Two unpaired electrons and paramagnetism. Free radicals are very reactive, but the unpaired electrons of O₂ are only weakly reactive: O₂ needs metal ions to accept electrons; in the electron transport chain, cytochrome c oxidase (Complex IV) reduces O₂ to water. [[K1 s. 102]]</li>
    <li><b>Draw the steps in ROS formation.</b> Four electrons for 2 H₂O, one at a time: O₂ → O₂•⁻ → H₂O₂ → OH• → 2 H₂O. Ionising radiation also produces ROS. Targets: nucleic acids, fatty acids, amino acids, enzymes containing sulphydryl groups. [[K1 s. 102]]</li>
    <li><b>Defence.</b> Exogenous (vitamin C) and endogenous (glutathione, catalase, SOD) antioxidants; in oxidative stress the capacity is exceeded and cell damage develops. [[K1 s. 102]]</li>
    <li><b>Dose: pressure and time.</b> Inspired O₂ &lt;50 kPa (FiO₂ 0.5 at 1 atm) is safe. With 100% O₂, lung function falls in healthy volunteers at 24 hours and early signs of ARDS appear at 48 hours; individual variability is large. For a diver, ambient pressure rises by 100 kPa for every 10 m; the diver calculates the maximum exposure time from the depth and the total time. [[K1 s. 102–103, 434]]</li>
    <li><b>Practice.</b> FiO₂ &lt;0.5 where possible and, if higher, for the shortest time; O₂ is never withheld in hypoxaemia; in anaesthesia, 100% O₂ promotes absorption atelectasis. Bleomycin: alert card, no O₂ if possible, SaO₂ 88–92% if needed; the possible mechanism is the bleomycin–iron complex producing ROS with O₂. [[K1 s. 103, 109]]</li>
    <li><b>Finish with balance.</b> ROS are not only harmful: the respiratory burst in phagocytes and the oxidation of iodide to iodine by H₂O₂ in the thyroid. [[K1 s. 102]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Here the most productive drawing is the four-electron ladder: O₂ → O₂•⁻ → H₂O₂ → OH• → 2 H₂O; write "+e⁻" above each arrow and "ROS" below the intermediates, and add beside it where SOD, catalase and glutathione come in. If time allows, draw the 50 kPa limit on a graph of inspired O₂ pressure against time, and mark 24 and 48 hours at 100% O₂.</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Why is O₂ paramagnetic? How does absorption atelectasis arise and how is it reduced in anaesthesia? What roles do ROS play in the body? How do you calculate the inspired O₂ pressure in a diver? How do you give O₂ to a patient who has received bleomycin? All the answers are in the sections above. [[K1 s. 102–103]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d24-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>O₂ toxicity most often affects three systems: CNS (Paul Bert; seizures and loss of consciousness with hyperbaric O₂), lung (Lorrain Smith; bronchopulmonary dysplasia in premature neonates, absorption atelectasis and ARDS in older children and adults) and retina (retrolental fibroplasia, i.e. ROP). [[K1 s. 102]]</li>
    <li>The two unpaired electrons of O₂ make it paramagnetic; these electrons are weakly reactive and O₂ needs metal ions to accept electrons (Complex IV in the electron transport chain). [[K1 s. 102]]</li>
    <li>Four electrons are taken up one at a time for 2 H₂O; the intermediates are the superoxide anion, H₂O₂ and the hydroxyl radical (ROS). Ionising radiation also produces ROS. [[K1 s. 102]]</li>
    <li>ROS damage nucleic acids, fatty acids, amino acids and –SH-containing enzymes. Both exogenous (vitamin C) and endogenous (glutathione, catalase, SOD) antioxidants provide protection; in oxidative stress their capacity is exceeded. [[K1 s. 102]]</li>
    <li>ROS are also useful: the respiratory burst in phagocytes, and the oxidation of I⁻ → I₂ by H₂O₂ in the thyroid. [[K1 s. 102]]</li>
    <li>Inspired O₂ &lt;50 kPa (FiO₂ 0.5 at 1 atm) is safe; the risk increases with pressure and time. For a diver, ambient pressure rises by 100 kPa for every 10 m; the diver calculates the maximum O₂ exposure time from the depth and the total time. [[K1 s. 102–103, 434]]</li>
    <li>With 100% O₂, lung function falls at 24 hours and early signs of ARDS may be seen at 48 hours. FiO₂ is kept &lt;0.5 where possible and, if higher, the duration is kept short; O₂ is never withheld in hypoxaemia. [[K1 s. 103]]</li>
    <li>Bleomycin (Hodgkin lymphoma, testicular carcinoma) causes pulmonary fibrosis; the risk appears increased in those who later receive supplemental O₂: alert card, no O₂ if possible, SaO₂ 88–92% if needed. The bleomycin–iron complex produces ROS with O₂ that cleave DNA. [[K1 s. 103]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="24"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/23">← Chapter 23 · Pulmonary circulation</a>
    <a href="#/dersler/fizyoloji/25">Next: Chapter 25 · Ventilatory failure →</a>
  </nav>
</section>`,
};
