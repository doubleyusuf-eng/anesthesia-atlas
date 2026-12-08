/* Fizyoloji Bölüm 67 · Böbrek işlevi, anatomisi ve kan akımı (K1 İngilizce baskı s. 307–312).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz67-1'] = {
  no: 1, kok: 'On the functions and anatomy of the kidney:', kagit: 'Paper A · physiology, Chapter 67', kaynak: '[[K1 s. 307–308]]',
  onermeler: [
    { t: 'The right renal artery is shorter than the left because the aorta lies slightly to the left of the midline.', d: false, n: 'False. Because the aorta lies to the left of the midline, the right renal artery is longer; because the IVC lies on the right, the left renal vein is longer. [[K1 s. 307]]' },
    { t: 'The kidney is an important site of gluconeogenesis.', d: true, n: 'True. The book lists gluconeogenesis under homeostasis of blood composition. [[K1 s. 307]]' },
    { t: 'Each kidney contains about 100 000 nephrons.', d: false, n: 'False. Each kidney contains about 1 000 000 nephrons. [[K1 s. 307]]' },
    { t: 'The vasa recta arise from the efferent arterioles and supply the medulla.', d: true, n: 'True. Blood in these vessels flows in the opposite direction to tubular fluid in the loop of Henle, forming a countercurrent arrangement. [[K1 s. 308]]' },
    { t: 'Macula densa cells lie in the wall of the afferent arteriole and secrete renin.', d: false, n: 'False. Renin is secreted by the granular cells in the wall of the afferent arteriole; the macula densa, at the junction of the DCT and the thick ascending limb, senses tubular Na⁺ and Cl⁻ concentrations. [[K1 s. 308]]' },
  ],
};
VERI.sorular['fiz67-2'] = {
  no: 2, kok: 'On renal blood flow and autoregulation:', kagit: 'Paper A · physiology, Chapter 67', kaynak: '[[K1 s. 309–310]]',
  onermeler: [
    { t: 'The kidneys make up about 1% of body weight yet receive about 20% of cardiac output.', d: true, n: 'True. This is about 1000 mL/min, far more than the kidneys need for their own metabolism because they filter the blood. [[K1 s. 309]]' },
    { t: 'Blood flow to the inner medulla is greater than flow to the glomerulus.', d: false, n: 'False. The glomerulus receives about 500, the outer medulla 100 and the inner medulla only 20 mL/100 g/min. [[K1 s. 309]]' },
    { t: 'Constriction of the efferent arteriole raises glomerular capillary hydrostatic pressure and increases GFR.', d: true, n: 'True. Blood backs up in the glomerulus, but total renal resistance rises, so RBF falls. [[K1 s. 309]]' },
    { t: 'In tubuloglomerular feedback, the second messenger released from the macula densa dilates the afferent arteriole via adenosine A1 receptors.', d: false, n: 'False. A1 stimulation constricts the afferent arteriole, contracts the mesangial cells and suppresses renin release; as a result RBF and GFR fall. [[K1 s. 310]]' },
    { t: 'In the myogenic response, stretch opens mechanically gated, non-selective cation channels in the arteriolar smooth muscle.', d: true, n: 'True. The membrane depolarises and the smooth muscle contracts; resistance rises and flow stays constant. [[K1 s. 309]]' },
  ],
};
VERI.sorular['fiz67-3'] = {
  no: 3, kok: 'On the renin–angiotensin system, acute kidney injury and measurement of RBF:', kagit: 'Paper A · physiology, Chapter 67', kaynak: '[[K1 s. 310–311]]',
  onermeler: [
    { t: 'Renin raises blood pressure by directly contracting vascular smooth muscle.', d: false, n: 'False. Renin is a proteolytic enzyme that does not itself act on vessels; it cleaves angiotensinogen to angiotensin I. [[K1 s. 310]]' },
    { t: 'Sympathetic stimulation increases renin release via β1-adrenoceptors.', d: true, n: 'True. The other two stimuli are reduced tubular flow sensed by the macula densa and low afferent arteriolar pressure. [[K1 s. 310]]' },
    { t: 'Prerenal acute kidney injury is potentially reversible because glomerular and tubular function remain intact.', d: true, n: 'True. In intrinsic renal injury, by contrast, there is structural damage; it does not resolve immediately when the cause is removed. [[K1 s. 311]]' },
    { t: 'In Goodpasture’s disease the glomerulonephritis is centred on the podocytes.', d: false, n: 'False. Goodpasture’s disease involves the basement membrane; the podocytes are involved in minimal change disease. [[K1 s. 311]]' },
    { t: 'PAH clearance gives renal blood flow directly, not renal plasma flow.', d: false, n: 'False. PAH clearance gives RPF; RBF = RPF / (1 − haematocrit). [[K1 s. 311]]' },
  ],
};

const D67_NAV = [
  ['d67-islev', 'Functions'], ['d67-anatomi', 'Anatomy'], ['d67-nefron', 'The nephron and its blood supply'], ['d67-jga', 'Juxtaglomerular apparatus'],
  ['d67-rbf', 'Renal blood flow'], ['d67-arteriyol', 'Afferent and efferent tone'], ['d67-mekanizma', 'Mechanism of autoregulation'],
  ['d67-raas', 'Renin–angiotensin–aldosterone'], ['d67-pg', 'Eicosanoids'], ['d67-aki', 'Acute kidney injury'], ['d67-olcum', 'Measuring RBF'],
  ['d67-p1', 'Part I'], ['d67-p2', 'Part II'], ['d67-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/67'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 6 · Chapter 67', baslik: 'Renal function, anatomy and blood flow',
  lede: 'The kidney filters the blood to regulate its composition and makes hormones. To do so, it receives a very large, tightly regulated blood flow relative to the proportion of body weight it accounts for. [[K1 s. 307–309]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D67_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d67-islev">
  <h2>Functions of the kidney</h2>
  <p class="intro">The work of the kidney falls into two groups: homeostasis of blood composition and endocrine roles. [[K1 s. 307]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Eight functions in two groups</h3></div>
    <div data-viz="f67_islev"></div>
    <p class="viz-cap" aria-live="polite"><b>Functions of the kidney.</b> Tap a function to see where it takes place and which chapter covers it in detail. [[K1 s. 307]]</p>
    <p class="viz-foot">Classification map; the size of the boxes does not indicate order of importance.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Homeostasis:</b> plasma volume and electrolyte concentration, plasma osmolarity, excretion of waste products and drugs (or their metabolites), gluconeogenesis (the kidney is an important site of gluconeogenesis) and the metabolic component of acid–base balance. <b>Endocrine:</b> erythropoietin, which controls red cell production; activation of vitamin D to 1,25-dihydroxycholecalciferol; and renin, the first hormone of the renin–angiotensin–aldosterone axis. [[K1 s. 307]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d67-anatomi">
  <h2>Anatomy and vessels of the kidney</h2>
  <p class="intro">The kidneys are bean-shaped, retroperitoneal solid organs at the level of T12–L3; they have a cortex externally, a medulla internally and a collecting system towards the hilum. [[K1 s. 307]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Section, coverings and major vessels</h3></div>
    <div data-viz="f67_anatomi"></div>
    <p class="viz-cap" aria-live="polite"><b>Section.</b> The cortex lies outside and the medulla inside; the extensions of the cortex, the renal columns, pass deep into the medulla. Switch between the layers and vessels. [[K1 s. 307]]</p>
    <p class="viz-foot">Schematic; sizes and differences in vessel length are exaggerated.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The coverings, from inside out: renal capsule, perirenal fat, renal fascia and pararenal layer. Nerves, vessels and lymphatics enter through the hilum in the middle of the concave medial border. The minor calyces join to form the major calyces, which form the renal pelvis; the pelvis continues as the ureter. [[K1 s. 307]]</p>
    <p>The renal arteries are paired arteries arising directly from the aorta; there are sometimes additional (accessory) arteries. Because the aorta lies slightly to the left of the midline, the right renal artery is longer. The renal veins drain directly into the IVC; because the IVC lies to the right of the midline, the left renal vein is longer. [[K1 s. 307]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book calls the layer outside the renal fascia "pararenal fascia"; its established name is pararenal fat.</div>
</section>

<section class="wrap blk ders-sec" id="d67-nefron">
  <h2>The nephron and its blood supply</h2>
  <p class="intro">The functional unit is the nephron (about 1 000 000 in each kidney); the filtrate passes through a series of tubules from the glomerulus to the collecting duct, and its blood supply comes from an unusual arteriolar arrangement. [[K1 s. 307–308]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Path of the filtrate and of the blood</h3></div>
    <div data-viz="f67_nefron"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Glomerulus.</b> A tuft of capillaries in the cortex that filters plasma; the filtrate collects in Bowman's capsule. Press "Next" or switch to "Blood path". [[K1 s. 307]]</p>
    <p class="viz-foot">Schematic single nephron; segment lengths and the arrangement of the vasa recta are representative. Details: Chapters 68–69.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Tubule.</b> The convoluted PCT stays in the cortex and reabsorbs most of the filtered substances. The loop of Henle (LOH) consists of the thin descending limb into the medulla, the hairpin turn, and the thin and thick ascending limbs; its main job is to establish a longitudinal osmotic gradient in the medulla. The DCT is the site of regulated reabsorption in the cortex; the collecting duct (CD) is an important site of water reabsorption and opens into the minor calyx. [[K1 s. 307]]</p>
    <p><b>Blood.</b> The afferent arteriole divides into the glomerular capillaries, which rejoin as the efferent arteriole. The relative resistance of the two arterioles sets the glomerular capillary hydrostatic pressure, the main driving force of filtration, and thereby the GFR. The vasa recta leave the efferent arteriole to supply the medulla and carry blood in the opposite direction to tubular fluid in the loop (countercurrent). The result: the cortex is well perfused and the medulla poorly perfused; this prevents washout of the medullary solutes needed for water reabsorption. [[K1 s. 308]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The medullary gradient is established by the countercurrent multiplier of the loop of Henle; the vasa recta, as a countercurrent exchanger, only preserve it (Chapter 69). The book's wording "required to generate the gradient" blurs this division of labour.</div>
</section>

<section class="wrap blk ders-sec" id="d67-jga">
  <h2>Juxtaglomerular apparatus</h2>
  <p class="intro">The DCT loops back to its own glomerulus; three specialised groups of cells at the point of contact form the juxtaglomerular apparatus (JGA) and regulate RBF and GFR. [[K1 s. 308–309]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Three components, one signalling chain</h3></div>
    <div data-viz="f67_jga"></div>
    <p class="viz-cap" aria-live="polite"><b>Juxtaglomerular apparatus.</b> Tap a component. [[K1 s. 308]]</p>
    <p class="viz-foot">Schematic; cell sizes are not to scale.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Granular cells</b> lie in the wall of the afferent arteriole and secrete renin. <b>Macula densa</b> cells lie at the junction of the DCT and the thick ascending limb of the LOH; they sense tubular Na⁺ and Cl⁻ concentrations. <b>Extraglomerular mesangial cells</b> communicate with the macula densa by purinergic signalling and control the granular cells and the smooth muscle of the afferent arteriole. [[K1 s. 308–309]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d67-rbf">
  <h2>Renal blood flow and autoregulation</h2>
  <p class="intro">The kidneys account for about 1% of body weight but receive 20% of cardiac output, about 1000 mL/min; this flow is held constant over a wide range of pressures. [[K1 s. 309]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Change the mean arterial pressure</h3></div>
    <div data-viz="f67_otoreg"></div>
    <p class="viz-cap" aria-live="polite"><b>MAP 100 mmHg.</b> You are within the autoregulation range (75–165 mmHg); GFR is constant at about 125 mL/min. Drag the slider. [[K1 s. 309]]</p>
    <p class="viz-foot">The curve is schematic, following the figure in the book; the slope outside the range is representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Unlike tissues such as skeletal muscle, the kidney receives far more blood than it needs for its own metabolism because it filters the blood. Flow is not distributed evenly: the glomerulus receives about 500, the outer medulla 100 and the inner medulla 20 mL/100 g/min. [[K1 s. 309]]</p>
    <p>If flow is too high, the high pressure causes end-organ damage and there is no time for reabsorption in the tubules: pressure diuresis. If it is too low, ischaemia develops; the poorly perfused medulla and the metabolically active PCT are most affected, and toxic metabolites accumulate in the blood because filtration is reduced. For this reason RBF stays constant over the MAP range of 75–165 mmHg: renal autoregulation (Chapter 34). [[K1 s. 309]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d67-arteriyol">
  <h2>Afferent and efferent arteriolar tone</h2>
  <p class="intro">RBF and GFR are adjusted by the tone of the two arterioles; because they are controlled separately, RBF and GFR can be determined independently of each other. [[K1 s. 309]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Two taps: RBF, glomerular pressure and GFR</h3></div>
    <div data-viz="f67_arteriyol"></div>
    <p class="viz-cap" aria-live="polite"><b>Both arterioles at basal tone.</b> Constrict the afferent or the efferent arteriole. [[K1 s. 309]]</p>
    <p class="viz-foot">Direction model: the arrows show the direction of change; their magnitude is representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Whichever constricts, total renal vascular resistance rises and RBF falls. For GFR, however, the two arterioles act in opposition: afferent constriction lowers the pressure reaching the glomerulus and GFR falls; efferent constriction causes blood to back up in the glomerulus, so pressure and GFR rise. [[K1 s. 309]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d67-mekanizma">
  <h2>Mechanisms of autoregulation: myogenic and tubuloglomerular</h2>
  <p class="intro">The mechanism is not fully elucidated; it has two components: the response of the afferent arteriole to stretch, and tubuloglomerular feedback (TGF), which works through flow sensing by the macula densa. [[K1 s. 309–310]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>When perfusion pressure rises: step by step</h3></div>
    <div data-viz="f67_tgf"></div>
    <p class="viz-cap" aria-live="polite"><b>Myogenic · 1.</b> Perfusion pressure rises and the afferent arteriole is stretched. Press "Next" or switch to the fall in pressure. [[K1 s. 309]]</p>
    <p class="viz-foot">Schematic; it is not certain whether the second messenger is ATP, ADP or AMP.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Myogenic.</b> When pressure rises, the stretched afferent arteriole contracts, its diameter falls, resistance rises and flow stays constant; when pressure falls, it relaxes. Stretch opens mechanically gated, non-selective cation channels in the smooth muscle; the membrane depolarises and the muscle contracts. [[K1 s. 309]]</p>
    <p><b>TGF.</b> The JGA monitors the flow through the DCT. When pressure rises, glomerular pressure and filtration rise, and more Na⁺ and Cl⁻ reach the macula densa. The macula densa takes up the ions through its Na⁺/K⁺/2Cl⁻ co-transporter; water follows, and the cell swells in proportion to the GFR. A second messenger based on adenosine, released in proportion to the swelling, binds to adenosine A1 receptors in the JGA: the afferent arteriole constricts (RBF ↓), the glomerular mesangial cells contract and reduce the filtration surface (GFR ↓), and renin secretion by the granular cells is suppressed. When pressure falls, everything is reversed. [[K1 s. 309–310]]</p>
    <p>One possibility for the source of the messenger: to relieve the swelling, the basolateral Na⁺/K⁺-ATPase speeds up, intracellular ATP falls, and ADP and AMP rise and leak out of the cell. [[K1 s. 310]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d67-raas">
  <h2>The renin–angiotensin–aldosterone axis</h2>
  <p class="intro">Renin is released when perfusion is low; the angiotensin II formed raises systemic pressure, and therefore renal perfusion pressure, in four ways. [[K1 s. 310]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From stimulus to four targets</h3></div>
    <div data-viz="f67_raas"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Stimuli.</b> The granular cells release renin in response to three stimuli. Press "Next". [[K1 s. 310]]</p>
    <p class="viz-foot">Flow chart; arrow thicknesses are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Stimuli:</b> reduced tubular flow sensed by the macula densa; low afferent arteriolar pressure (the granular cells act as "intrarenal baroreceptors"); sympathetic stimulation via β1-adrenoceptors. Renin does not act on vessels itself: it cleaves angiotensinogen, made by the liver, to angiotensin I, and ACE converts that to angiotensin II. The reaction catalysed by renin is the regulated, rate-limiting step. [[K1 s. 310]]</p>
    <p><b>In the kidney</b> angiotensin II constricts both arterioles, but its effect is greater on the efferent arteriole, whose basal diameter is smaller: systemic pressure rises, and glomerular pressure and GFR are relatively preserved. At very high levels it contracts the mesangial cells, the filtration area shrinks and GFR falls markedly. <b>In systemic vessels</b> it is a potent veno- and vasoconstrictor. <b>In the adrenal</b> it triggers aldosterone secretion from the zona glomerulosa; aldosterone increases Na⁺ and water reabsorption in the DCT and CD and expands plasma volume (Chapter 69). <b>In the brain</b> it increases thirst in the hypothalamus and ADH release from the posterior pituitary (ADH increases water reabsorption in the CD); it also directly increases noradrenaline release from sympathetic neurones, causing arteriolar vasoconstriction. [[K1 s. 310]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d67-pg">
  <h2>Eicosanoids and NSAIDs</h2>
  <p class="intro">When vasopressors stay high for a long time, the kidney counters them with its own vasodilator prostaglandins; NSAIDs remove this safety mechanism. [[K1 s. 310–311]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Arteriolar balance in haemorrhage or sepsis</h3></div>
    <div data-viz="f67_pg"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> Vasopressors are low; the arterioles are open. Choose a condition. [[K1 s. 310]]</p>
    <p class="viz-foot">Direction model; the length of the RBF bar is representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In haemorrhage and sepsis, noradrenaline and angiotensin II are persistently high; prolonged constriction of the afferent and efferent arterioles reduces RBF markedly. The kidney responds locally by producing PGE₂ and PGI₂; these oppose the vasoconstrictors and try to increase RBF and GFR. NSAIDs inhibit cyclo-oxygenase, which is needed for prostaglandin synthesis; these patients benefit less from the safety mechanism. [[K1 s. 310–311]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d67-aki">
  <h2>Clinical importance: pathophysiology of acute kidney injury</h2>
  <p class="intro">Acute kidney injury (AKI) is a rapid (&lt; 48 h) loss of kidney function defined by a rise in serum creatinine or a fall in urine output; the causes fall into three groups. [[K1 s. 311]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Prerenal, intrinsic renal, postrenal</h3></div>
    <div data-viz="f67_aki"></div>
    <p class="viz-cap" aria-live="polite"><b>Acute kidney injury.</b> Tap a group of causes to see which part of the nephron is affected and why GFR falls. [[K1 s. 311]]</p>
    <p class="viz-foot">Classification map on a schematic nephron.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Prerenal:</b> severe hypovolaemia and hypotension impair RBF, glomerular pressure falls and GFR decreases. Because the glomerulus and tubule are intact, it is potentially reversible. <b>Postrenal:</b> urine flow is obstructed; the rising tubular pressure lowers filtration pressure and GFR. [[K1 s. 311]]</p>
    <p><b>Intrinsic renal:</b> an ischaemic, cytotoxic or inflammatory insult causes structural damage to the glomerulus or tubule; for this reason it does not resolve immediately when the cause is removed. By site: <b>acute tubular necrosis</b> (ATN; the most common; high metabolism and poor perfusion make the tubule susceptible to ischaemia, and prolonged hypoperfusion kills tubular cells; toxins: myoglobin in rhabdomyolysis, aminoglycosides); <b>glomerulonephritis</b> (podocyte: minimal change disease; basement membrane: Goodpasture’s disease; mesangium: IgA nephropathy through IgA deposition; glomerular capillaries: deposition of antigen–antibody complexes in SLE and rheumatoid arthritis); <b>acute interstitial nephritis</b> (hypersensitivity to NSAIDs, penicillins, allopurinol). [[K1 s. 311]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d67-olcum">
  <h2>Measuring renal blood flow</h2>
  <p class="intro">To measure RBF you need a substance that is both freely filtered and actively secreted: then all of the substance arriving in the renal artery passes into the urine and none is left in the venous blood. The substance closest to this criterion is para-aminohippuric acid (PAH). [[K1 s. 311]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>RPF and RBF from PAH clearance</h3></div>
    <div data-viz="f67_pah"></div>
    <p class="viz-cap" aria-live="polite"><b>RPF = 550 mL/min, RBF = 1000 mL/min.</b> Change the urine flow, the PAH concentrations and the haematocrit. [[K1 s. 311]]</p>
    <p class="viz-foot">The starting values are examples (the book gives no numbers), chosen to match an RBF ≈ 1000 mL/min.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>PAH (194 Da) is small enough to be freely filtered and is secreted into the tubule by the organic anion transporter OAT1. If the PAH entering the kidney equals the PAH in the urine, RPF equals the PAH clearance. The clearance of a substance X is the volume of plasma completely cleared of X per unit time (Chapter 69): urine volume/time × [X]urine / [X]plasma. The method gives RPF, not RBF: RBF = RPF / (1 − haematocrit). [[K1 s. 311]]</p>
    <p>Cannulating the renal artery and vein, measuring PAH in both and applying the Fick principle is more accurate but too invasive for routine use. According to the book, PAH underestimates RBF by either route: only 90% of RBF goes to the glomerulus, and the rest supplies the parenchyma, where PAH cannot be secreted into the tubule. [[K1 s. 311]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The underestimate applies only to the urinary clearance method: because a renal vein sample accounts for the extraction ratio (≈ 90%), the Fick method does not underestimate RBF.</div>
</section>

<section class="wrap blk ders-sec" id="d67-p1">
  <h2>In Part I</h2>
  <p class="intro">MTF topics: the functions of the kidney, the differences in length of the renal vessels, the segments and number of nephrons, the vasa recta, the three components of the JGA, RBF values and the autoregulation range, the effects of afferent and efferent constriction, TGF, the stimuli for renin and the actions of angiotensin II, NSAIDs, the classification of AKI and PAH clearance. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz67-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz67-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz67-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d67-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"What is renal autoregulation? By which mechanisms is it achieved and why is it important in anaesthesia?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Numbers.</b> 1% of body weight, 20% of cardiac output (≈ 1000 mL/min); glomerulus 500, outer medulla 100, inner medulla 20 mL/100 g/min. [[K1 s. 309]]</li>
    <li><b>Definition.</b> RBF (and GFR) stays constant over the MAP range of 75–165 mmHg. Why it is necessary: high flow → pressure damage and pressure diuresis; low flow → ischaemia of the medulla and PCT, accumulation of toxic metabolites. [[K1 s. 309]]</li>
    <li><b>Effectors.</b> Afferent or efferent constriction lowers RBF; afferent constriction lowers GFR, efferent constriction raises it; thus RBF and GFR are adjusted independently. [[K1 s. 309]]</li>
    <li><b>Myogenic response.</b> Stretch → mechanically gated cation channels → depolarisation → the afferent arteriole contracts; it relaxes when pressure falls. [[K1 s. 309]]</li>
    <li><b>TGF.</b> ↑ GFR → ↑ Na⁺/Cl⁻ to the macula densa → uptake via NKCC, the cell swells → adenosine-based messenger → A1: afferent constriction, mesangial contraction, renin suppression. [[K1 s. 309–310]]</li>
    <li><b>Hormones.</b> Renin (reduced tubular flow, low afferent pressure, β1) → angiotensin II constricts the efferent arteriole more, preserving GFR; if vasopressors stay high for a long time, PGE₂/PGI₂ protect RBF, and NSAIDs prevent this. [[K1 s. 310–311]]</li>
    <li><b>Clinical.</b> Hypotension below the autoregulation range and hypovolaemia cause prerenal AKI; if prolonged, it progresses to ATN. [[K1 s. 311]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. x axis MAP (mmHg; 75 and 165 marked), y axis flow; a flat plateau between the two marks, sloping sections outside. Beside it draw the glomerulus: the afferent and efferent arterioles, the glomerular capillaries between them, the macula densa where the DCT touches, and the granular cells in the afferent wall. [[K1 s. 308–309]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> What are the components of the JGA? Why does angiotensin II preserve GFR? Why are NSAIDs dangerous in a bleeding patient? How is AKI classified? How is RBF measured and why is PAH used? All of the answers are in the sections above. [[K1 s. 308–311]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d67-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Functions: plasma volume, electrolytes and osmolarity, excretion, gluconeogenesis, the metabolic component of acid–base balance; endocrine: erythropoietin, active vitamin D, renin. [[K1 s. 307]]</li>
    <li>T12–L3, retroperitoneal; the right renal artery and left renal vein are longer; ≈ 1 000 000 nephrons in each kidney. [[K1 s. 307]]</li>
    <li>Afferent → glomerulus → efferent → vasa recta: the cortex is well perfused, the medulla poorly perfused, and medullary solutes are not washed out. [[K1 s. 308]]</li>
    <li>JGA: granular cell (renin), macula densa (Na⁺/Cl⁻ sensing), extraglomerular mesangial cell (purinergic signalling). [[K1 s. 308–309]]</li>
    <li>RBF ≈ 1000 mL/min (20% of cardiac output); constant over the MAP range of 75–165 mmHg; mechanism myogenic + TGF (adenosine, A1). [[K1 s. 309–310]]</li>
    <li>Efferent constriction raises GFR, afferent constriction lowers it; angiotensin II constricts the efferent arteriole more; PGE₂/PGI₂ oppose vasopressors, and NSAIDs prevent this. [[K1 s. 309–311]]</li>
    <li>AKI (&lt; 48 h): prerenal (reversible), intrinsic (ATN most common; GN; interstitial nephritis), postrenal (obstruction). [[K1 s. 311]]</li>
    <li>RPF = PAH clearance (194 Da, OAT1); RBF = RPF / (1 − Hct). [[K1 s. 311]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="67"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/66">← Chapter 66 · Liver function</a>
    <a href="#/dersler/fizyoloji/68">Next: Chapter 68 · Renal filtration and reabsorption →</a>
  </nav>
</section>`,
};
