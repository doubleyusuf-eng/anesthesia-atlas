/* Fizyoloji Bölüm 77 · Metabolizma (K1 İngilizce baskı s. 373–383).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz77-1'] = {
  no: 1, kok: 'For glycolysis and the citric acid cycle:', kagit: 'Paper A · physiology, Chapter 77', kaynak: '[[K1 s. 373–375]]',
  onermeler: [
    { t: 'The enzyme that converts glucose to glucose-6-phosphate in the liver is hexokinase.', d: false, n: 'False. Glucokinase in the liver and hexokinase in other tissues catalyse this step; one ATP is used. [[K1 s. 373]]' },
    { t: 'Glycolysis neither consumes O₂ nor produces CO₂, so it can proceed under both aerobic and anaerobic conditions.', d: true, n: 'True. Glycolysis takes place in the cytoplasm. It converts glucose to two molecules of pyruvate, with a net yield of 2 ATP and 2 NADH. [[K1 s. 373–374]]' },
    { t: 'Under anaerobic conditions pyruvate is reduced to lactate by NADH via lactate dehydrogenase; this regenerates NAD⁺.', d: true, n: 'True. If NAD⁺ is not regenerated, glycolysis stops; lactate is later converted in the liver to pyruvate or to glucose (Cori cycle). [[K1 s. 374]]' },
    { t: 'Because the citric acid cycle does not consume O₂, it keeps running even if mitochondrial PO₂ falls below 0.4 kPa.', d: false, n: 'False. The cycle does not consume O₂, but the electron transport chain that regenerates NAD⁺ and FAD depends on O₂; at PO₂ < 0.4 kPa the cycle stops. [[K1 s. 375]]' },
    { t: 'No CO₂ is released in the steps from succinyl-CoA to oxaloacetate.', d: true, n: 'True. The carbon number stays at 4; this stage yields one ATP, one NADH and one FADH₂. CO₂ is released in the isocitrate–α-ketoglutarate and α-ketoglutarate–succinyl-CoA steps. [[K1 s. 375]]' },
  ],
};
VERI.sorular['fiz77-2'] = {
  no: 2, kok: 'For the electron transport chain, ATP yield and fat metabolism:', kagit: 'Paper A · physiology, Chapter 77', kaynak: '[[K1 s. 376–378]]',
  onermeler: [
    { t: 'Cyanide binds the haem group of complex III and stops electron flow.', d: false, n: 'False. Cyanide binds the haem group of complex IV (cytochrome c oxidase) and prevents O₂ binding. [[K1 s. 376]]' },
    { t: 'In brown adipose tissue H⁺ returns to the matrix bypassing complex V, and the energy is converted to heat instead of ATP.', d: true, n: 'True. This is called uncoupling; it is an important heat-producing pathway in the neonate. [[K1 s. 377]]' },
    { t: 'According to the book\'s calculation, one glucose molecule yields 36 ATP by aerobic metabolism.', d: true, n: 'True. 4 ATP + 10 NADH × 3 + 2 FADH₂ × 1 = 36; under anaerobic conditions only 2 ATP. [[K1 s. 377–378]]' },
    { t: 'Long-chain fatty acids cross the mitochondrial membrane without a carrier.', d: false, n: 'False. Short- and medium-chain fatty acids enter directly; long-chain ones must use the carnitine shuttle. [[K1 s. 378]]' },
    { t: 'Erythrocytes can use ketone bodies as an energy source during prolonged starvation.', d: false, n: 'False. Erythrocytes have no mitochondria; they depend entirely on glycolysis and cannot use ketone bodies. [[K1 s. 378]]' },
  ],
};
VERI.sorular['fiz77-3'] = {
  no: 3, kok: 'For storage, hormones and basal metabolic rate:', kagit: 'Paper A · physiology, Chapter 77', kaynak: '[[K1 s. 380–383]]',
  onermeler: [
    { t: 'Muscle cannot release glucose from its glycogen stores into the circulation because it lacks glucose-6-phosphatase.', d: true, n: 'True. This step exists only in the liver; muscle glycogen (≈200 g) is used only for the muscle\'s own metabolism. [[K1 s. 380–381]]' },
    { t: 'Sympathetic nerves to the β-cells inhibit insulin release through α2 receptors.', d: true, n: 'True. Direct sympathetic innervation suppresses release via α2. The book also states that circulating adrenaline increases release via β2; its net effect is mostly suppression because α2 predominates (Atlas note). [[K1 s. 382]]' },
    { t: 'The GLUT-1 glucose transporter in brain cells is insulin-dependent.', d: false, n: 'False. GLUT-1 in the brain and GLUT-2 in the liver are insulin-independent. GLUT-4 in adipose tissue, skeletal muscle and the heart is insulin-dependent. [[K1 s. 382]]' },
    { t: 'Basal metabolic rate increases by about 20% in pregnancy.', d: true, n: 'True. This is because of the metabolism of the fetus and placenta and the growth of the uterus and breasts. [[K1 s. 383]]' },
    { t: 'Metformin can worsen lactic acidosis by inhibiting hepatic gluconeogenesis.', d: true, n: 'True. The liver uses lactate as a substrate in gluconeogenesis; metformin reduces hepatic lactate uptake. [[K1 s. 375]] [[K1 s. 381]]' },
  ],
};

const D77_NAV = [
  ['d77-genel', 'Cellular respiration'], ['d77-glikoliz', 'Glycolysis'], ['d77-laktik', 'Lactic acidosis'],
  ['d77-krebs', 'Citric acid cycle'], ['d77-etz', 'Electron transport chain'], ['d77-atp', 'How much ATP from glucose?'],
  ['d77-yag', 'Fat metabolism'], ['d77-keton', 'Ketone bodies'], ['d77-protein', 'Protein breakdown'],
  ['d77-depo', 'Storage'], ['d77-glukoneo', 'Gluconeogenesis'], ['d77-ppp', 'Pentose phosphate pathway'],
  ['d77-hormon', 'Insulin and glucagon'], ['d77-dka', 'Diabetic ketoacidosis'], ['d77-bmh', 'BMR and METs'],
  ['d77-p1', 'Part I'], ['d77-p2', 'Part II'], ['d77-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/77'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 8 · Chapter 77', baslik: 'Metabolism',
  lede: 'Carbohydrate, fat and protein metabolism converge on a common pathway through acetyl-CoA, the citric acid cycle and the electron transport chain. Understanding these pathways, nutrient stores and their regulation by insulin and glucagon helps explain lactic acidosis, DKA and the use of METs in preoperative assessment. [[K1 s. 373–383]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D77_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d77-genel">
  <h2>Metabolism and cellular respiration</h2>
  <p class="intro">Metabolism is the sum of all biochemical reactions in a living organism: <b>anabolism</b>, which builds larger molecules from smaller ones, and <b>catabolism</b>, which breaks larger molecules down and releases energy. [[K1 s. 373]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Three nutrients, one common pathway</h3></div>
    <div data-viz="f77_harita"></div>
    <p class="viz-cap" aria-live="polite"><b>Glucose.</b> It is converted to pyruvate by glycolysis in the cytoplasm and to acetyl-CoA in the mitochondria; glycolysis can proceed under both aerobic and anaerobic conditions. Touch another nutrient. [[K1 s. 373]]</p>
    <p class="viz-foot">Schematic map; only the key intermediates are shown.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Cellular respiration</b> is the catabolic process in which carbohydrate, fat and protein are broken down in a series of redox reactions that yield ATP; the final oxidising agent is O₂. Because O₂ is too reactive to be used directly, electrons are passed on by intermediate carriers: <b>NAD⁺</b> (nicotinamide adenine dinucleotide) and <b>FAD</b> (flavin adenine dinucleotide). [[K1 s. 373]]</p>
    <p>There are four stages: <b>glycolysis</b> (glucose → pyruvate), <b>lipolysis</b> (free fatty acid → acetyl-CoA), <b>protein breakdown</b> (keto acid by oxidative deamination; the amino group goes to the urea cycle) and the <b>citric acid cycle</b>, which all of them reach. The <b>electron transport chain</b> in the inner mitochondrial membrane transfers electrons from the cycle’s NADH and FADH₂ to O₂. The energy released pumps H⁺ across the membrane, creating the gradient that drives ATP synthesis. [[K1 s. 373]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-glikoliz">
  <h2>Glycolysis</h2>
  <p class="intro">Glycolysis (the Embden–Meyerhof pathway) converts glucose to two molecules of pyruvate in the cytoplasm and yields a net two ATP and two NADH. [[K1 s. 373]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From glucose to pyruvate: ATP spent and gained</h3></div>
    <div data-viz="f77_glikoliz"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Phosphorylation.</b> Glucose is converted to glucose-6-phosphate, the "active" form of glucose, at the cost of one ATP: glucokinase in the liver, hexokinase in other tissues. Press the Next button. [[K1 s. 373]]</p>
    <p class="viz-foot">Simplified pathway; only the key intermediates are shown out of the seven. Overall equation: C₆H₁₂O₆ + 2 NAD⁺ + 2 ADP + 2 Pᵢ → 2 pyruvate + 2 H⁺ + 2 ATP + 2 H₂O + 2 NADH (the book gives the NAD⁺ coefficient as 1; the correct value is 2). [[K1 s. 374]]</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Phosphorylating glucose immediately keeps free glucose in the cytoplasm low, so the diffusion gradient from outside the cell inwards is maintained. Glucose-6-phosphate also comes from the breakdown of glycogen by glycogen phosphorylase. The six-carbon molecule passes through seven intermediates and is split into two three-carbon pyruvate molecules; one more ATP is spent on the way and four ATP are gained. No O₂ is consumed and no CO₂ is produced. [[K1 s. 373–374]]</p>
    <p>Glycolysis needs NAD⁺ to continue; this is where aerobic and anaerobic conditions diverge. Under <b>aerobic</b> conditions NADH exchanges its electrons across the mitochondrial wall with NAD⁺ or FAD, and pyruvate enters the mitochondrion and joins the cycle. Under <b>anaerobic</b> conditions the chain does not work; pyruvate is reduced to lactate by <b>lactate dehydrogenase</b> and NAD⁺ is regenerated. When PO₂ recovers, lactate is oxidised back to pyruvate, or it travels in the circulation to the liver and is converted to pyruvate or, by gluconeogenesis, to glucose: the <b>Cori cycle</b>. Yeast, which has no liver, regenerates NAD⁺ by fermentation, converting lactate to ethanol. [[K1 s. 374]]</p>
    <p>The intermediate <b>1,3-bisphosphoglycerate</b> is isomerised to <b>2,3-DPG</b>, which binds tightly to deoxyhaemoglobin. When PO₂ falls, the O₂-sensitive phosphofructokinase speeds up glycolysis; the rising 2,3-DPG facilitates the release of O₂ from Hb (Chapter 8). [[K1 s. 375]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-laktik">
  <h2>Clinical importance: lactic acidosis</h2>
  <p class="intro">Lactic acidosis most often arises from reduced regional or global O₂ delivery, but this is not its only cause. [[K1 s. 375]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Where does lactate accumulate? Production and clearance</h3></div>
    <div data-viz="f77_laktik"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> The liver takes up lactate formed in tissues and uses it in gluconeogenesis: production and clearance are in balance. Select a cause. [[K1 s. 375]]</p>
    <p class="viz-foot">Flow widths are qualitative; the book gives no lactate values.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Reduced O₂ delivery:</b> limb and mesenteric ischaemia, cardiac arrest, severe shock (septic, cardiogenic, etc.). <b>Reduced lactate clearance:</b> liver or kidney dysfunction; the biguanide <b>metformin</b> reduces hepatic gluconeogenesis, so hepatic lactate uptake falls and the acidosis worsens. <b>Cytotoxic hypoxia:</b> poisons such as cyanide stop the chain; the cell cannot use O₂ and is left with glycolysis for ATP. [[K1 s. 375]]</p>
    <p>Management centres on identifying and correcting the underlying cause and may involve surgery or organ support (O₂, fluid, inotropes, haemofiltration, etc.). Sodium bicarbonate is rarely given, if there is cardiovascular compromise due to profound acidosis or accompanying severe hyperkalaemia. [[K1 s. 375]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-krebs">
  <h2>Citric acid cycle</h2>
  <p class="intro">The citric acid (Krebs, tricarboxylic acid) cycle oxidises the acetyl group to CO₂ in the mitochondrial matrix, conserving energy in NADH and FADH₂. [[K1 s. 375]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Turn the cycle once: follow the carbon number</h3></div>
    <div data-viz="f77_krebs"></div>
    <p class="viz-cap" aria-live="polite"><b>Entry.</b> Pyruvate (3C) is converted with CoA-SH and NAD⁺ to acetyl-CoA (2C); one CO₂ and one NADH are released. Press the Next button. [[K1 s. 375–376]]</p>
    <p class="viz-foot">Schematic cycle: eight intermediates are named. The products of the entry reaction are kept separate from the cycle counter; a rectangular ring is used on wide and narrow screens.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The cycle's main fuel is <b>acetyl-CoA</b>: a two-carbon acetyl group attached to the carrier coenzyme A, which is derived from a B vitamin. Acetyl-CoA comes from pyruvate or from β-oxidation of fatty acids; other substances, such as the keto acids arising from amino acid deamination, enter the cycle at different points. [[K1 s. 375]]</p>
    <p>Acetyl-CoA (2C) combines with oxaloacetate (4C) to form citrate (6C); citrate is the start of the cycle and is conventionally drawn at 12 o'clock. Citrate is decarboxylated via an intermediate to α-ketoglutarate (5C), which then undergoes decarboxylation in the presence of CoA to form succinyl-CoA (4C); at each step one NADH and one CO₂ are released. From succinyl-CoA to oxaloacetate the carbon number stays at 4 and no CO₂ is released; this part yields one ATP, one NADH and one FADH₂. [[K1 s. 375]]</p>
    <p>Overall, for each acetyl group: acetyl-CoA + 3 NAD⁺ + FAD + ADP + Pᵢ + 2 H₂O → CoA-SH + 3 NADH + FADH₂ + 3 H⁺ + ATP + 2 CO₂. The cycle does not consume O₂, but because the chain that regenerates NAD⁺ and FAD depends on O₂, it stops when mitochondrial <b>PO₂ &lt; 0.4 kPa</b>. [[K1 s. 375]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-etz">
  <h2>Electron transport chain and oxidative phosphorylation</h2>
  <p class="intro">The chain consists of five protein complexes on the inner surface of the inner mitochondrial membrane: it passes electrons from NADH and FADH₂ to O₂, pumps H⁺ with this energy, and makes ATP with the returning H⁺. [[K1 s. 376]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Electron flow, H⁺ gradient, ATP synthase</h3></div>
    <div data-viz="f77_etz"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal (coupled).</b> NADH gives its electrons to complex I and FADH₂ to complex II; coenzyme Q carries them to III and cytochrome c to IV; IV passes the electrons to O₂ to form water. H⁺ flows back through complex V, driving ATP synthesis. Change the state. [[K1 s. 376–377]]</p>
    <p class="viz-foot">Schematic membrane section: the two rows are the same inner membrane, the matrix lies between them and the intermembrane space is outside; the number of pumped H⁺ is representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Coenzyme Q</b> (ubiquinone) carries electrons from complexes I and II to III, and <b>cytochrome c</b> carries them from III to IV. <b>Complex IV</b> (cytochrome c oxidase) passes the electrons to O₂ to form water; <b>cyanide</b> binds its haem group and prevents O₂ binding. The energy released in electron transfer pumps H⁺ from the matrix into the intermembrane space, and an electrochemical gradient arises. [[K1 s. 376]]</p>
    <p>The last stage is ATP synthesis: <b>complex V</b> (ATP synthase) is a channel in the inner membrane; as H⁺ returns through it to the matrix, ATP is made. This is called <b>oxidative phosphorylation</b> and is normally <b>coupled</b>. In brown adipose tissue, channels that open bring H⁺ back bypassing complex V: <b>uncoupling</b>; energy is released as heat instead of being conserved in ATP, and this is an important route of thermogenesis in the neonate. In the chain one NADH yields 3 ATP and one FADH₂ yields 1 ATP. [[K1 s. 376–377]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-atp">
  <h2>How much ATP from one glucose?</h2>
  <p class="intro">Anaerobic metabolism yields 2 ATP from one glucose, aerobic metabolism 36 ATP. [[K1 s. 377–378]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The ATP ledger: add up stage by stage</h3></div>
    <div data-viz="f77_atp"></div>
    <p class="viz-cap" aria-live="polite"><b>Glycolysis.</b> One glucose yields 2 ATP, 2 pyruvate and 2 NADH. Without O₂ the ledger closes here: the 2 NADH cannot be used, and the yield is 2 ATP. Press the Next button. [[K1 s. 377]]</p>
    <p class="viz-foot">The book's conversion factors: NADH = 3 ATP, FADH₂ = 1 ATP [[K1 s. 377–378]]. In classical teaching FADH₂ counts as 2 ATP; with the measured P/O ratios (NADH ≈ 2.5, FADH₂ ≈ 1.5) the true yield is ≈ 30–32 ATP.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Each pyruvate gives one NADH on conversion to acetyl-CoA, and in the cycle each acetyl-CoA gives 3 NADH, 1 FADH₂ and 1 ATP. The total comes to 4 ATP, 10 NADH and 2 FADH₂; the chain adds 10 × 3 + 2 × 1 = 32 ATP, and the result is 36 ATP. [[K1 s. 377–378]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-yag">
  <h2>Fat metabolism: lipolysis and β-oxidation</h2>
  <p class="intro">Fat yields more than twice the ATP of the same mass of carbohydrate or protein; in the mitochondrion fatty acids are broken by β-oxidation into two-carbon acetyl-CoA units. [[K1 s. 378]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From triglyceride to acetyl-CoA</h3></div>
    <div data-viz="f77_yag"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Lipolysis.</b> Triglyceride in adipose tissue is broken down by lipases into three free fatty acids and glycerol; the fatty acids circulate bound to albumin, and glycerol goes to the liver. Press the Next button. [[K1 s. 378–379]]</p>
    <p class="viz-foot">Schematic; in the 12-carbon example the carrier numbers are corrected according to the note below. Transport on albumin applies to the fatty acids; the book's albumin arrow is not used for glycerol. ≈ 100 ATP is a classical approximate calculation and is not combined with the 3/1 factors of the previous figure.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Fatty acids are stored as <b>triglyceride</b>, three fatty acids esterified with glycerol. Glycerol is converted to glucose in the liver by gluconeogenesis, and cells use the circulating glucose for ATP. Short- and medium-chain fatty acids enter the mitochondrion directly; long-chain ones are first activated with coenzyme A (fatty acyl-CoA) and then cross the inner membrane by the <b>carnitine shuttle</b>; carnitine returns. In the matrix each round of β-oxidation removes a two-carbon piece as acetyl-CoA; acetyl-CoA enters the cycle. [[K1 s. 378–379]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> The book's figure gives 7 NADH and 7 FADH₂ for a 12-carbon fatty acid; five rounds of β-oxidation yield 6 acetyl-CoA, 5 NADH and 5 FADH₂. The result of about 100 ATP is still roughly correct with the classical factors (≈ 95).</div>
</section>

<section class="wrap blk ders-sec" id="d77-keton">
  <h2>Clinical importance: ketone bodies and tissue fuels</h2>
  <p class="intro">When carbohydrate is scarce (starvation) or cannot enter the cell (DKA), fat becomes the main energy source; ketone bodies arise from the acetyl-CoA that accumulates in the mitochondrion. [[K1 s. 378]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Which tissue burns what?</h3></div>
    <div data-viz="f77_yakit"></div>
    <p class="viz-cap" aria-live="polite"><b>Fed state.</b> The brain uses only glucose, the heart mostly fatty acids, and erythrocytes only glucose (glycolysis); ketone bodies are almost absent. Change the state. [[K1 s. 378]]</p>
    <p class="viz-foot">Proportions are qualitative; the book's only number is that in prolonged starvation up to 70% of the brain's energy requirement is met from ketone bodies.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>When acetyl-CoA rises, two molecules condense spontaneously to make ketone bodies: <b>acetone, acetoacetic acid, β-hydroxybutyric acid</b>. This is normal in starvation and pathological in diabetic ketoacidosis. According to the book, the liver converts ketone bodies back to acetyl-CoA and feeds them into the cycle; the heart uses ketones alongside fatty acids in starvation; the brain normally does not use fatty acids and adapts to ketones in starvation. The erythrocyte, which has no mitochondria, depends on glycolysis and cannot use ketones. [[K1 s. 378]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Atlas note.</b> The liver makes ketone bodies but cannot use them: the enzyme that reactivates acetoacetate (succinyl-CoA:3-ketoacid CoA transferase) is absent from the liver. The main tissues that burn ketones are the brain, heart, skeletal muscle and kidney.</div>
</section>

<section class="wrap blk ders-sec" id="d77-protein">
  <h2>Protein breakdown</h2>
  <p class="intro">Protein is the body's structural building material; it is used for energy only when amino acids are plentiful or in starvation, and it is inefficient: 1.75 g of protein is needed for the energy of 1 g of carbohydrate. [[K1 s. 378]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Two ways to remove the amino group</h3></div>
    <div data-viz="f77_protein"></div>
    <p class="viz-cap" aria-live="polite"><b>Oxidative deamination.</b> In the liver, deaminases remove the amino group: a keto acid and ammonia (NH₃) are released. Change the pathway. [[K1 s. 378]]</p>
    <p class="viz-foot">Schematic; the amino acid skeleton is shown as a single block.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Protein is first broken down to its amino acids; using an amino acid for energy requires removal of its amino group. The keto acid from <b>oxidative deamination</b> enters the cycle: it is used for energy, for gluconeogenesis, or for the synthesis of another amino acid or a fatty acid. The toxic NH₃ is converted to non-toxic urea in the <b>urea (ornithine) cycle</b>; 3 ATP molecules are used per molecule of urea formed. Glutamate, however, is also deaminated in the kidney, and its NH₃ is excreted straight into the urine: no energy is spent on the urea cycle. [[K1 s. 378]]</p>
    <p>In <b>transamination</b>, aminotransferases transfer the amino group to a keto acid or another amino acid to make a new amino acid. Nine <b>essential amino acids</b> cannot be made this way and must come from the diet: phenylalanine, valine, threonine, tryptophan, isoleucine, methionine, leucine, lysine, histidine. [[K1 s. 378]] [[K1 s. 380]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-depo">
  <h2>How are carbohydrate, fat and protein stored?</h2>
  <p class="intro">Humans eat intermittently but must produce ATP continuously; so nutrients are stored and released slowly. [[K1 s. 380]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Glycogenesis and glycogenolysis: liver and muscle</h3></div>
    <div data-viz="f77_depo"></div>
    <p class="viz-cap" aria-live="polite"><b>Fed state (insulin).</b> Glucose → glucose-6-phosphate → glucose-1-phosphate (phosphoglucomutase) → glycogen (glycogen synthase); insulin increases the activity of glycogen synthase. Change the state. [[K1 s. 380–381]]</p>
    <p class="viz-foot">Schematic; store sizes are the book's rounded values.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Glycogen</b> is a glucose polymer similar to starch in plants. The liver holds ≈ 100 g, releases it as glucose into the circulation, and maintains plasma glucose for only ≈ 24 hours; then gluconeogenesis takes over. Muscle holds ≈ 200 g but cannot release it into the circulation; it is used only within the muscle. When glucose falls, glycogen phosphorylase breaks glycogen down (<b>glycogenolysis</b>); this is stimulated by glucagon and adrenaline, and in skeletal muscle by growth hormone. The glucose-6-phosphate re-formed goes to glycolysis or the pentose phosphate pathway; because glucose-6-phosphatase is present only in the liver, return to blood glucose occurs only there. [[K1 s. 380–381]]</p>
    <p><b>Triglyceride</b> is the body's main energy store, mostly in fat cells. Enterocytes package dietary triglyceride into <b>chylomicrons</b>; chylomicrons deliver exogenous triglyceride to tissues, and the excess goes to adipose tissue (Chapter 64). The liver also makes triglyceride (<b>lipogenesis</b>): after a meal insulin is high, and when the glycogen store is full, excess carbohydrate and amino acids are converted to fatty acids and glycerol, esterified and released into the circulation as <b>VLDL</b>; VLDL distributes endogenous triglyceride to tissues. <b>Protein</b> is structural, but muscle is an amino acid store that can be broken down in starvation. [[K1 s. 380]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-glukoneo">
  <h2>Gluconeogenesis</h2>
  <p class="intro">Gluconeogenesis is the anabolic pathway that builds glucose from non-carbohydrate precursors using energy; together with glycogenolysis it prevents plasma glucose falling too far. [[K1 s. 380]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Which precursor enters where?</h3></div>
    <div data-viz="f77_glukoneo"></div>
    <p class="viz-cap" aria-live="polite"><b>Lactate.</b> Lactate from muscle and erythrocytes is converted in the liver to pyruvate, then to oxaloacetate and glucose: the Cori cycle. Touch another precursor. [[K1 s. 374]] [[K1 s. 380]]</p>
    <p class="viz-foot">Schematic; the pathway is drawn not as the reverse of glycolysis but as a separate pathway starting from oxaloacetate.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Most occurs in the liver and a small part in the kidney. It may seem odd for the liver to spend energy making glucose that other tissues will burn; but the brain depends mostly, and the erythrocyte entirely, on glucose. Substrates: lactate, pyruvate, glycerol, amino acids and all the intermediates of the citric acid cycle. The pathway is not the reverse of glycolysis but a separate one; it starts from four-carbon <b>oxaloacetate</b>. <b>Glucagon</b>, released when glucose falls, drives the pathway; <b>metformin</b> acts by inhibiting gluconeogenesis. [[K1 s. 380–381]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-ppp">
  <h2>Pentose phosphate pathway</h2>
  <p class="intro">The pentose phosphate pathway (hexose monophosphate shunt) is an anabolic carbohydrate pathway with two functions: it produces pentose sugars for nucleic acids and NADPH for intracellular reduction reactions. [[K1 s. 381]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The G6PD gate: from NADPH to Fe²⁺</h3></div>
    <div data-viz="f77_ppp"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal G6PD.</b> When NADP⁺ rises, G6PD becomes active and glucose-6-phosphate enters the pathway; NADPH reduces glutathione, and glutathione keeps Hb in the Fe²⁺ state. Change the state. [[K1 s. 381]]</p>
    <p class="viz-foot">Schematic; the book's only number is that the pathway supplies ≈ 60% of the cell's NADPH requirement.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The pathway starts with glucose-6-phosphate, the active form of glucose. Whether the molecule goes to glycolysis or to this pathway is decided by the enzyme of the first step, <b>glucose-6-phosphate dehydrogenase (G6PD)</b>; it is more active as NADP⁺ rises. The pathway supplies ≈ 60% of the cell's NADPH; NADPH reduces <b>glutathione</b>, the antioxidant that prevents damage by reactive oxygen species (Chapter 24). In <b>G6PD deficiency</b> the pathway cannot be used, reducing power is lost, and there is a tendency to metHb (Fe³⁺) formation (Chapter 8). [[K1 s. 381]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-hormon">
  <h2>Insulin and glucagon</h2>
  <p class="intro">At rest plasma glucose is held tightly at 3.5–5.5 mmol/L: insulin lowers it and glucagon raises it. [[K1 s. 381]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The two hormones and their targets by blood glucose</h3></div>
    <div data-viz="f77_hormon"></div>
    <p class="viz-cap" aria-live="polite"><b>Glucose 4.5 mmol/L.</b> Within the normal range the two hormones are in balance. Use the slider to adjust the glucose concentration. [[K1 s. 381]]</p>
    <p class="viz-foot">Schematic; hormone bars are qualitative and are not a release equation or an absolute on/off model. The book gives only the 3.5–5.5 mmol/L range.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Insulin</b> is the body's main anabolic hormone; it is a peptide made in the β-cells of the islets of Langerhans in the pancreas. Its precursor <b>proinsulin</b> consists of the A and B chains, joined by two disulphide bridges, and the C-peptide; when endopeptidases cleave off the C-peptide, insulin is formed, and it is stored with free C-peptide in the same vesicles. The main trigger of exocytosis is a rise in plasma glucose. Release is <b>biphasic</b>: first the vesicles of ready-made insulin empty and plasma insulin rises rapidly; when the vesicles run out, the β-cells release insulin as it is made. Sympathetic nerves directly inhibit release via α2; the book states that adrenaline released from the adrenal medulla increases release via β2 and that this is important in exercise (muscle takes up glucose via the insulin-dependent GLUT-4). Atlas note: the β2 effect exists, but circulating adrenaline usually suppresses insulin release because the α2 effect predominates; plasma insulin falls in exercise. [[K1 s. 381–382]]</p>
    <p>Insulin has three main effects: <b>glucose uptake</b> (GLUT-4: adipose tissue, skeletal muscle, heart; GLUT-1 in the brain and GLUT-2 in the liver are not insulin-dependent); <b>storage</b> (hepatic glycogenesis, fatty acid synthesis in the liver, esterification in adipose tissue); and <b>suppression of endogenous glucose production</b> (lipolysis, glycogenolysis, gluconeogenesis). Insulin also increases amino acid uptake (protein synthesis) and K⁺ uptake. This K⁺ uptake is a feed-forward response that limits postprandial hyperkalaemia. Rising glucose signals a meal and anticipates the accompanying K⁺ load. An insulin–dextrose infusion uses this mechanism to treat hyperkalaemia. [[K1 s. 382]]</p>
    <p><b>Glucagon</b> is a peptide of the α-cells. According to the book, α-cells have no glucose sensor; release is stimulated by the increased autonomic activity of hypoglycaemia and by circulating adrenaline, and inhibited by insulin, somatostatin, and high free fatty acid and ketone levels. Glucagon increases gluconeogenesis and glycogenolysis and suppresses glycolysis in the liver (intermediates are left for gluconeogenesis). It is especially important in starvation, because the brain depends heavily on glucose (Chapter 78). [[K1 s. 382–383]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-dka">
  <h2>Clinical importance: diabetic ketoacidosis</h2>
  <p class="intro">In type 1 diabetes, autoimmune destruction of β-cells causes absolute insulin deficiency; if the exogenous insulin dose is insufficient (acute illness, non-adherence to treatment), DKA develops. [[K1 s. 382]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From insulin deficiency to Kussmaul breathing</h3></div>
    <div data-viz="f77_dka"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Insulin is insufficient.</b> Glucose uptake into cells falls and hepatic glycogenolysis and gluconeogenesis rise: plasma glucose increases. Press the Next button. [[K1 s. 382]]</p>
    <p class="viz-foot">Schematic chain; the book gives no numbers for DKA. K⁺ loss and plasma K⁺ level are not the same thing; in the figure hypokalaemia is shown as a possible consequence.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Low insulin switches on lipolysis and β-oxidation; acetyl-CoA rises in the liver and ketone bodies are made. Hyperglycaemia causes marked hypovolaemia and renal electrolyte loss through <b>osmotic diuresis</b>; marked <b>hypokalaemia</b> in particular may develop. Ketones cause acidaemia; the carotid bodies stimulate the respiratory centre and VT rises: <b>Kussmaul breathing</b>. In severe hypovolaemia lactic acid worsens the acidosis. The paradox: while plasma glucose is high, most cells are starved of glucose because GLUT-4 is not working. [[K1 s. 382]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-bmh">
  <h2>Basal metabolic rate and metabolic equivalent</h2>
  <p class="intro">Basal metabolic rate (BMR) is the energy expended per unit time in mental and physical rest, in a comfortable environment, 12 hours after a meal; it is corrected for age and body surface area. [[K1 s. 383]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Factors affecting BMR, and the MET ladder</h3></div>
    <div data-viz="f77_bmh"></div>
    <p class="viz-cap" aria-live="polite"><b>Adult BMR.</b> ≈ 200 kJ m⁻² h⁻¹ (40 kcal m⁻² h⁻¹). Select a factor or switch to the MET ladder. [[K1 s. 383]]</p>
    <p class="viz-foot">Schematic; only the magnitudes given in the book are written (pregnancy 20%, neonate ≈ 2 times, age 2% per decade). The book's 200 kJ and 40 kcal values are not exact unit equivalents.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Increase:</b> exercise; high catecholamines, including stress; hyperthyroidism (thyroid hormones are the main regulator of basal rate); pregnancy (metabolism of fetus and placenta, with uterine and breast growth, ≈ 20%) and lactation (milk production; breastfeeding is recommended for weight loss after delivery); high or low ambient temperature and fever; meals (for 6 hours after a large meal, mostly from oxidative deamination of amino acids in the liver); childhood (growth and thermoregulation; neonatal BMR is ≈ 2 times the adult rate, Chapter 84). <b>Decrease:</b> hypothyroidism; starvation (to conserve fat and protein stores); age (≈ 2% per decade). It used to be thought lower in women; once lean body mass is taken into account there is no sex difference. [[K1 s. 383]]</p>
    <p>The <b>MET</b> gives the energy cost of an activity as multiples of BMR: 1 MET is awake, at rest and fasted for more than 12 hours; 3 METs is walking on the level at a moderate pace; 4 METs is climbing two flights of stairs without stopping; 8 METs is light jogging; 10 METs is strenuous exercise. In preoperative assessment, a functional capacity below 4 METs means poor physiological reserve and a higher risk of perioperative cardiac events (Chapter 43). [[K1 s. 383]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-p1">
  <h2>In Part I</h2>
  <p class="intro">What is asked in MTF: the site, enzymes and yield of glycolysis, the aerobic–anaerobic distinction and the fate of lactate, 2,3-DPG, causes of lactic acidosis, the carbon numbers of the cycle and the 0.4 kPa threshold, the complexes and cyanide, uncoupling, 36 and 2 ATP, the carnitine shuttle, ketone bodies and the erythrocyte, protein breakdown and essential amino acids, glycogen stores, gluconeogenesis and metformin, G6PD, insulin release and GLUT types, glucagon, DKA, factors affecting BMR and the 4 MET threshold. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz77-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz77-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz77-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d77-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"How is ATP obtained from one glucose molecule? Why does lactate rise in a patient in septic shock, and what other causes produce lactic acidosis?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition.</b> Cellular respiration: breakdown of nutrients by redox reactions to generate ATP; final oxidising agent O₂, intermediate carriers NAD⁺ and FAD. [[K1 s. 373]]</li>
    <li><b>Glycolysis.</b> Cytoplasm; glucokinase/hexokinase; 2 ATP spent, 4 gained: net 2 ATP, 2 NADH, 2 pyruvate; no O₂ consumed. [[K1 s. 373–374]]</li>
    <li><b>Aerobic pathway.</b> Pyruvate → acetyl-CoA (NADH, CO₂); in the cycle each acetyl-CoA yields 3 NADH, 1 FADH₂, 1 ATP, 2 CO₂; stops at PO₂ &lt; 0.4 kPa. [[K1 s. 375]]</li>
    <li><b>Chain.</b> I, II → Q → III → cytochrome c → IV → O₂; H⁺ gradient and complex V; NADH 3, FADH₂ 1 ATP; total 36 ATP. [[K1 s. 376–378]]</li>
    <li><b>Anaerobic pathway.</b> To regenerate NAD⁺, pyruvate → lactate via LDH; yield 2 ATP; lactate goes to pyruvate or glucose in the liver (Cori). [[K1 s. 374]] [[K1 s. 377]]</li>
    <li><b>Lactic acidosis.</b> Reduced O₂ delivery (shock, ischaemia, arrest); reduced clearance (liver, kidney, metformin); cytotoxic hypoxia (cyanide, complex IV). [[K1 s. 375–376]]</li>
    <li><b>Treatment.</b> The cause: source control, O₂, fluid, inotropes, haemofiltration; bicarbonate only with profound acidosis and cardiovascular compromise or severe hyperkalaemia. [[K1 s. 375]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. On the left a cytoplasm box: glucose → G6P → 2 pyruvate (−2 / +4 ATP, 2 NADH), with a lower branch LDH → lactate. On the right the mitochondrion: acetyl-CoA, a cycle starting with citrate at 12 o'clock (6C → 5C → 4C, two CO₂), and beneath it on the inner membrane complexes I–V, H⁺ arrows and ATP synthase. A ledger at the side: 4 ATP + 10 × 3 + 2 × 1 = 36. [[K1 s. 374–377]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Where does 2,3-DPG come from? Why does cyanide raise lactate? What is uncoupling, and why is it important in the neonate? Why can the erythrocyte not use ketones? Why does muscle glycogen not contribute to blood glucose? How does insulin lower K⁺? Why do hypokalaemia and Kussmaul breathing occur in DKA? Which factors change BMR, and why is 4 METs important? [[K1 s. 375–383]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d77-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>The four steps of catabolism (glycolysis, lipolysis, protein breakdown, citric acid cycle) converge on the electron transport chain; O₂ is the final electron acceptor. [[K1 s. 373]]</li>
    <li>Glycolysis proceeds without O₂ in the cytoplasm; NAD⁺ is regenerated by electron transfer to the mitochondrion under aerobic conditions and by lactate production under anaerobic conditions. [[K1 s. 373–374]]</li>
    <li>Three mechanisms of lactic acidosis: reduced O₂ delivery, reduced clearance (liver, kidney, metformin), cytotoxic hypoxia (cyanide). [[K1 s. 375]]</li>
    <li>The cycle goes 6C → 5C → 4C releasing two CO₂, yields 3 NADH, 1 FADH₂ and 1 ATP per acetyl, and stops at PO₂ &lt; 0.4 kPa. [[K1 s. 375]]</li>
    <li>Cyanide blocks complex IV; uncoupling in brown fat produces heat; the aerobic yield is 36 and the anaerobic 2 ATP. [[K1 s. 376–378]]</li>
    <li>A long-chain fatty acid enters by the carnitine shuttle; ketone bodies arise when acetyl-CoA accumulates; in prolonged starvation ketones can supply up to 70% of the brain’s energy, and the erythrocyte uses only glucose. [[K1 s. 378]]</li>
    <li>Liver glycogen ≈ 100 g (≈ 24 h), muscle ≈ 200 g (not released into the circulation); gluconeogenesis starts from oxaloacetate, is switched on by glucagon and suppressed by metformin; G6PD deficiency predisposes to metHb. [[K1 s. 380–381]]</li>
    <li>Insulin is released in two phases, activates GLUT-4 and drives K⁺ into cells; its absence in DKA causes hyperglycaemia, ketosis, hypokalaemia and Kussmaul breathing. BMR ≈ 40 kcal m⁻² h⁻¹; below 4 METs means poor reserve. [[K1 s. 381–383]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="77"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/76">← Chapter 76 · Plasma components</a>
    <a href="#/dersler/fizyoloji/78">Next: Chapter 78 · Starvation →</a>
  </nav>
</section>`,
};
