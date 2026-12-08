/* Fizyoloji Bölüm 68 · Renal filtrasyon ve geri emilim (K1 İngilizce baskı s. 313–317).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz68-1'] = {
  no: 1, kok: 'On the glomerular filtration barrier and selectivity:', kagit: 'Paper A · physiology, Chapter 68', kaynak: '[[K1 s. 313]]',
  onermeler: [
    { t: 'The three layers of the filtration barrier are the fenestrated capillary endothelium, the glomerular basement membrane and the podocytes.', d: true, n: 'True. Podocytes are the epithelial cells of Bowman\'s capsule; slit-like openings remain between their foot processes. [[K1 s. 313]]' },
    { t: 'Particles larger than 70 kDa are partially filtered.', d: false, n: 'False. Particles below 7 kDa are freely filtered, particles of 7–70 kDa are partially filtered, and above 70 kDa (e.g. immunoglobulins of about 150 kDa) they cannot pass through the pores. [[K1 s. 313]]' },
    { t: 'Albumin (67 kDa) is small enough to pass through the pores but is not filtered because of its negative charge.', d: true, n: 'True. The negative charges of the basement membrane and of the podocyte foot processes repel albumin. [[K1 s. 313]]' },
    { t: 'Small anions are also repelled by the barrier because of their negative charge and are not filtered.', d: false, n: 'False. Small anions do not come close enough to the barrier\'s proteins to be repelled; they are freely filtered. [[K1 s. 313]]' },
    { t: 'Acidic drugs mostly bind to α₁-acid glycoprotein and basic drugs to albumin.', d: false, n: 'False. It is the other way round: acidic compounds bind to albumin and basic compounds to α₁-acid glycoprotein; the protein-bound fraction is not filtered. [[K1 s. 313]]' },
  ],
};
VERI.sorular['fiz68-2'] = {
  no: 2, kok: 'On reabsorption and secretion in the proximal convoluted tubule:', kagit: 'Paper A · physiology, Chapter 68', kaynak: '[[K1 s. 313–314]]',
  onermeler: [
    { t: 'The PCT reabsorbs about 67% of the filtered HCO₃⁻.', d: false, n: 'False. The PCT reabsorbs 85% of HCO₃⁻, and 67% of Na⁺, K⁺, Cl⁻ and water. [[K1 s. 313]]' },
    { t: 'The Na⁺/K⁺-ATPase is located on the basolateral membrane of the tubular cell and keeps intracellular Na⁺ low.', d: true, n: 'True. This low intracellular Na⁺ drives co-transporters such as SGLT2 and the Na⁺/H⁺ counter-transporter. [[K1 s. 313–314]]' },
    { t: 'The Tmax for glucose is about 300 mg/min, and it is reached when the glucose concentration in the filtrate is about 12 mmol/L.', d: true, n: 'True. Beyond this point, as plasma glucose rises, glucose spills into the urine. [[K1 s. 314]]' },
    { t: 'Glycosuria is more common in pregnancy because GFR falls.', d: false, n: 'False. GFR rises in pregnancy; more glucose is filtered into the tubule and Tmax is exceeded at a lower plasma glucose concentration. Hormonal changes also contribute. [[K1 s. 314]]' },
    { t: 'Probenecid reduces the clearance of penicillin.', d: true, n: 'True. Both drugs are secreted by the same organic anion transporter. Its capacity is limited, and it preferentially transports probenecid. [[K1 s. 314]]' },
  ],
};
VERI.sorular['fiz68-3'] = {
  no: 3, kok: 'On clearance, GFR and filtration fraction:', kagit: 'Paper A · physiology, Chapter 68', kaynak: '[[K1 s. 315–317]]',
  onermeler: [
    { t: 'Because creatinine is secreted in the tubule, creatinine clearance underestimates GFR.', d: false, n: 'False. 10–20% of the excreted creatinine comes from secretion; so the clearance, and therefore the GFR, is slightly overestimated. In advanced renal failure the relative error increases. [[K1 s. 316]]' },
    { t: 'Cystatin C is freely filtered, then reabsorbed in the tubular cells and almost completely metabolised.', d: true, n: 'True. In future, creatinine and cystatin C together may give the best estimate of GFR. [[K1 s. 316]]' },
    { t: 'Urea is a more accurate marker of GFR than creatinine.', d: false, n: 'False. Urea production varies more than creatinine production with dietary protein, catabolism and hormonal state; it is largely reabsorbed in the PCT and collecting ducts. [[K1 s. 316]]' },
    { t: 'With the book\'s typical values, the net filtration pressure in the glomerulus is 13 mmHg.', d: true, n: 'True. (48 − 10) − (25 − 0) = 13 mmHg. [[K1 s. 315]]' },
    { t: 'With a renal blood flow of 1000 mL/min, a haematocrit of 0.4 and a GFR of 125 mL/min, the filtration fraction is about 20%.', d: true, n: 'True. Glomerular plasma flow is about 600 mL/min; 125/600 × 100 ≈ 20%. [[K1 s. 317]]' },
  ],
};

const D68_NAV = [
  ['d68-bariyer', 'Filtration barrier'], ['d68-pkt', 'Reabsorption in the PCT'], ['d68-glukoz', 'Hyperglycaemia and Tmax'],
  ['d68-salgi', 'Tubular secretion'], ['d68-klirens', 'Clearance'], ['d68-gfr', 'GFR and Starling forces'],
  ['d68-olcum', 'Measuring GFR'], ['d68-rrt', 'Renal replacement therapy'], ['d68-ff', 'Filtration fraction'],
  ['d68-p1', 'Part I'], ['d68-p2', 'Part II'], ['d68-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/68'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 6 · Chapter 68', baslik: 'Renal filtration and reabsorption',
  lede: 'The glomerulus turns part of the plasma into a protein-free filtrate; the tubule takes useful substances back from this filtrate and adds waste. Clearance expresses this work as a single number and is the basis of measuring GFR. [[K1 s. 313–317]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D68_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d68-bariyer">
  <h2>The filtration barrier: what passes and what stays?</h2>
  <p class="intro">In the glomerulus the high capillary hydrostatic pressure pushes part of the plasma through a three-layered barrier into Bowman's space; the barrier lets water and small solutes through, and retains blood cells and proteins. [[K1 s. 313]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Pass a molecule through the barrier</h3></div>
    <div data-viz="f68_bariyer"></div>
    <p class="viz-cap" aria-live="polite"><b>Glucose (small, uncharged).</b> Particles below 7 kDa pass freely through all three layers. Choose another molecule or set the size and charge yourself. [[K1 s. 313]]</p>
    <p class="viz-foot">Schematic section; layer thicknesses and pore size are not to scale. The kDa thresholds are from the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The filtering unit is the <b>renal corpuscle</b>: the glomerulus surrounded by Bowman's capsule. From inside out the barrier has three layers: the specialised <b>capillary endothelium</b> with large fenestrations, the <b>glomerular basement membrane</b>, a layer of supportive basal lamina, and the <b>podocytes</b>, the epithelial cells of the capsule. The foot processes of the podocytes wrap around the capillaries and leave slit-like openings between them. [[K1 s. 313]]</p>
    <p>Three factors determine selectivity. <b>Size:</b> the effective pore diameter is set by the fenestrations and the gaps between foot processes. <b>Charge:</b> most plasma proteins are negatively charged at physiological pH and are repelled by the negative charges of the basement membrane and the podocytes; small anions, however, do not come close enough to the barrier proteins to be repelled and are filtered. <b>Protein binding:</b> acidic compounds bind to albumin and basic compounds to α₁-acid glycoprotein; the bound fraction is not filtered, which determines the clearance of many drugs. [[K1 s. 313]]</p>
    <p>Haemoglobin (69.8 kDa in the book) is small enough to be filtered; this is why it has to be kept inside the red cell. [[K1 s. 313]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The haemoglobin tetramer is about 64.5 kDa; when free in plasma it splits into αβ dimers of about 32 kDa, which are filtered easily. The net charge of proteins is determined not by the pKa but by the isoelectric point: a protein with an isoelectric point below 7.4 is negatively charged at physiological pH.</div>
</section>

<section class="wrap blk ders-sec" id="d68-pkt">
  <h2>Reabsorption in the proximal convoluted tubule</h2>
  <p class="intro">Besides waste, the filtrate contains useful substances such as electrolytes, glucose and amino acids; the nephron takes these back, and the proximal convoluted tubule (PCT) does most of the work. [[K1 s. 313]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Transport in a PCT cell, step by step</h3></div>
    <div data-viz="f68_pkt"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Na⁺/K⁺-ATPase.</b> The pump in the basolateral membrane uses ATP to move Na⁺ out of the cell into the peritubular capillaries and takes in K⁺ in exchange; intracellular Na⁺ falls. Press "Next". [[K1 s. 313]]</p>
    <p class="viz-foot">Schematic cell; the number of transporters and the ion particles are representative, the percentages are from the book.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Fraction reabsorbed in the PCT</th><th>Substance</th></tr></thead>
    <tbody>
      <tr><td><b>67%</b></td><td>Na⁺, K⁺, Cl⁻, water</td></tr>
      <tr><td><b>85%</b></td><td>HCO₃⁻</td></tr>
      <tr><td><b>100%</b> (in a normal person)</td><td>Glucose, amino acids</td></tr>
    </tbody>
  </table></div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Active reabsorption</b> applies to most substances and is the reason for the high metabolic activity of the kidney. The low intracellular Na⁺ created by the pump drives two kinds of secondary transporter: <b>co-transporters</b>, such as the sodium–glucose co-transporter <b>SGLT2</b> that reabsorbs glucose, and <b>counter-transporters</b>, such as the <b>Na⁺/H⁺ counter-transporter</b> involved in acid excretion. [[K1 s. 313–314]]</p>
    <p><b>Passive reabsorption:</b> water returns passively because the balance of Starling forces favours bulk reabsorption (Chapter 36). Some dissolved electrolytes and small molecules such as urea are reabsorbed passively with the water. [[K1 s. 314]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d68-glukoz">
  <h2>Clinical importance: hyperglycaemia and the Tmax of glucose</h2>
  <p class="intro">The capacity of the co-transporters is limited: when the filtered glucose load exceeds this capacity, the excess spills into the urine. [[K1 s. 314]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Filtered, reabsorbed and excreted glucose as plasma glucose rises</h3></div>
    <div data-viz="f68_tmax"></div>
    <p class="viz-cap" aria-live="polite"><b>Plasma glucose 5 mmol/L.</b> All the filtered glucose is reabsorbed; there is no glucose in the urine. Raise the plasma glucose or choose "Pregnancy". [[K1 s. 314]]</p>
    <p class="viz-foot">Schematic; an ideal model with a sharp threshold. Tmax ≈ 300 mg/min and the threshold of ≈ 12 mmol/L are from the book; the size of the rise in GFR in pregnancy is representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The maximum reabsorptive capacity of SGLT2 for glucose (<b>Tmax</b>) is about 300 mg/min, and it is reached when the glucose concentration in the filtrate is about 12 mmol/L. In diabetes mellitus, glycosuria begins when plasma glucose rises enough for the filtered load to exceed the kidney's reabsorptive capacity. [[K1 s. 314]]</p>
    <p><b>In pregnancy</b> GFR rises (Chapter 82): more glucose is filtered into the tubule and Tmax is exceeded at a lower plasma glucose concentration. Together with hormonal changes, this explains why glycosuria is common in pregnancy. [[K1 s. 314]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d68-salgi">
  <h2>Tubular secretion and drug interactions</h2>
  <p class="intro">The PCT actively secretes waste from the peritubular capillaries into the tubular fluid, using energy; this gives more effective excretion than filtration alone. [[K1 s. 314]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>A shared transporter: penicillin and probenecid</h3></div>
    <div data-viz="f68_salgi"></div>
    <p class="viz-cap" aria-live="polite"><b>Penicillin alone.</b> The organic anion transporter secretes penicillin from the blood into the tubular fluid; its clearance is high. Press "Add probenecid". [[K1 s. 314]]</p>
    <p class="viz-foot">Schematic; the number of transporters and the clearance bar are representative, the direction and the interaction are from the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Many drugs are secreted by two separate transporters. The <b>organic anion transporter</b> secretes endogenous and exogenous anions such as uric acid, penicillin, probenecid and aspirin. Because all these substances use the same transporter, which has a limited capacity, one affects the clearance of another: probenecid is transported preferentially, so when they are given together the clearance of penicillin falls. This interaction was exploited in the Second World War, when penicillin was scarce. [[K1 s. 314]]</p>
    <p>The <b>organic cation transporter</b> secretes important cations such as creatinine, catecholamines and morphine. [[K1 s. 314]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d68-klirens">
  <h2>Clearance</h2>
  <p class="intro">The clearance of a substance (mL/min) is the volume of plasma that the kidneys completely clear of that substance per unit time; it gives the net result of filtration, reabsorption and secretion as a single number. [[K1 s. 314–315]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>What does "volume of plasma cleared" mean?</h3></div>
    <div data-viz="f68_klirens"></div>
    <p class="viz-cap" aria-live="polite"><b>The X that passes into the urine in one minute</b> equals the X contained in 125 mL of plasma: the clearance is 125 mL/min. Change the urine flow and the urine and plasma concentrations. [[K1 s. 315]]</p>
    <p class="viz-foot">Schematic; the starting values are representative (U = 125 units/mL, V = 1 mL/min, P = 1 unit/mL). The formula is from the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The concept follows from conservation of mass: the amount of X cleared from the plasma equals the amount of X found in the urine. Since amount = volume × concentration, the volume of plasma cleared × [X]<sub>plasma</sub> = the volume of urine excreted × [X]<sub>urine</sub>. Dividing by time and rearranging: [[K1 s. 315]]</p>
    <p style="text-align:center;font-size:17px"><b>Clearance = (volume of urine per unit time × [X]<sub>urine</sub>) / [X]<sub>plasma</sub></b> [[K1 s. 315]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d68-gfr">
  <h2>GFR and Starling forces</h2>
  <p class="intro">GFR is the volume of fluid passing from the glomerular capillaries into the tubules per unit time: 125 mL/min in a healthy adult, i.e. 180 L per day; Starling forces determine this rate. [[K1 s. 315]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The balance of forces across the glomerular capillaries</h3></div>
    <div data-viz="f68_starling"></div>
    <p class="viz-cap" aria-live="polite"><b>Typical values.</b> (48 − 10) − (25 − 0) = 13 mmHg of net pressure pushes fluid into Bowman's space. Try systemic hypotension or hypoalbuminaemia with the sliders. [[K1 s. 315]]</p>
    <p class="viz-foot">Schematic; a simple model in which GFR changes linearly with net pressure (Kf constant). The pressure values are from the book; the change in oncotic pressure along the capillary is not shown.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p style="text-align:center;font-size:17px"><b>GFR = K<sub>f</sub> × [(P<sub>i</sub> − P<sub>o</sub>) − (π<sub>i</sub> − π<sub>o</sub>)]</b> [[K1 s. 315]]</p>
    <p>P<sub>i</sub> and P<sub>o</sub> are the hydrostatic pressures inside and outside the capillary, and π<sub>i</sub> and π<sub>o</sub> are the oncotic pressures. The arrangement of the afferent and efferent arterioles keeps the glomerular capillary pressure high (Chapter 67): P<sub>i</sub> is typically 48 and P<sub>o</sub> 10 mmHg, so the driving hydrostatic difference is 38 mmHg. Oncotic pressure is a measure of the number of osmotically active particles in a compartment: π<sub>i</sub> comes from plasma proteins and is about 25 mmHg; since almost no protein is filtered, π<sub>o</sub> is zero. In the normal glomerulus proteins are almost completely excluded, so the reflection coefficient σ approaches 1 and is not written in the equation (Chapter 36). [[K1 s. 315]]</p>
    <p>The <b>glomerular filtration coefficient K<sub>f</sub></b> is the ease with which fluid crosses the barrier: it depends on the pore size, which is almost constant, and on the capillary surface area, which can vary slightly with contraction and relaxation of the mesangial cells. The net pressure changes with the glomerular hydrostatic pressure (e.g. decompensated systemic hypotension) or with the blood oncotic pressure (e.g. hypoalbuminaemia). [[K1 s. 315]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d68-olcum">
  <h2>Measuring GFR by clearance</h2>
  <p class="intro">For a substance that is freely filtered at the glomerulus and then neither reabsorbed nor secreted, the rate of appearance in the urine equals the rate of filtration; the clearance of this substance gives the GFR and indicates the degree of renal failure. [[K1 s. 316]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>What happens to four markers in the nephron?</h3></div>
    <div data-viz="f68_belirtec"></div>
    <p class="viz-cap" aria-live="polite"><b>Inulin.</b> Freely filtered, neither reabsorbed nor secreted: its clearance equals GFR and it is the gold standard. Choose another marker. [[K1 s. 316]]</p>
    <p class="viz-foot">Schematic nephron; arrow thicknesses are representative. 10–20% and 180 → 90 L/day are from the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Inulin</b> (not to be confused with insulin) is a small, exogenous polysaccharide. Measuring it requires a continuous infusion, so it is relatively invasive; it is used only in research that needs a very accurate GFR. [[K1 s. 316]]</p>
    <p><b>Creatinine</b> is an endogenous product of skeletal muscle metabolism; its clearance is measured using a blood sample and a 24-hour urine collection and provides only an estimate of GFR. The production rate depends on muscle mass and therefore on age, sex and race; algorithms such as the Cockcroft–Gault formula correct for age, sex and weight. 10–20% of the excreted creatinine is secreted in the PCT; this makes the clearance and the GFR appear slightly high. As disease progresses, filtration falls but secretion is preserved, so in advanced renal failure the relative error increases. In practice a 24-hour urine collection is not performed; if only the plasma creatinine is checked, GFR may fall by as much as 50% (from 180 to 90 L/day) without being noticed. [[K1 s. 316]]</p>
    <p><b>Urea</b> was used in the past; its production varies more than creatinine production with dietary protein, catabolism and hormonal state, and it is largely reabsorbed in the PCT and collecting ducts: it is very misleading. <b>Cystatin C</b> is a small endogenous molecule that is freely filtered, then reabsorbed by the tubular cells and almost completely metabolised. In future, creatinine and cystatin C together may give the best estimate of GFR. [[K1 s. 316]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d68-rrt">
  <h2>Clinical importance: renal replacement therapy</h2>
  <p class="intro">Renal failure may begin acutely or insidiously, has many causes and a complex pathogenesis; in the end the basic functions of the kidney are lost, and treatment means taking over these functions artificially. [[K1 s. 316]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The work of the kidney and the method that takes it over</h3></div>
    <div data-viz="f68_rrt"></div>
    <p class="viz-cap" aria-live="polite"><b>Renal failure.</b> Clearance of toxic substances (uraemia), electrolyte balance (life-threatening hyperkalaemia), water excretion (fluid overload) and acid excretion (acidaemia) are lost. Choose an RRT method. [[K1 s. 316]]</p>
    <p class="viz-foot">Schematic; the membrane and the flows are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Peritoneal dialysis:</b> a hyperosmolar dialysate is introduced into the peritoneal cavity. The peritoneum acts as a semipermeable membrane and does the "filtering"; water is drawn across the peritoneum by the osmolar gradient. Diffusion down the concentration gradient clears toxic substances and corrects electrolyte disturbances. [[K1 s. 316]]</p>
    <p><b>Intermittent haemodialysis and continuous haemofiltration</b> are simple in concept and complex in practice: they need an extracorporeal circuit and an artificial "kidney" with a cellulose or synthetic semipermeable membrane. The membrane sieves the blood like the natural kidney: small molecules such as water, electrolytes and waste pass through, while cells and large proteins stay in the blood. Depending on the method, diffusion, convection or both are used; "reabsorption" is provided by infusing pH-balanced, electrolyte-rich fluid into the bloodstream. [[K1 s. 316]]</p>
    <p><b>Renal transplantation</b> is the best way of replacing the function of a failed kidney. [[K1 s. 317]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d68-ff">
  <h2>Filtration fraction</h2>
  <p class="intro">The filtration fraction is the share of the plasma reaching the glomerulus that is filtered: normally about one fifth. [[K1 s. 317]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From blood to filtrate: 1000 → 600 → 125 mL/min</h3></div>
    <div data-viz="f68_ff"></div>
    <p class="viz-cap" aria-live="polite"><b>Haematocrit 0.4.</b> Of a renal blood flow of 1000 mL/min, about 600 mL/min is plasma; if GFR is 125 mL/min, the filtration fraction is 125/600 × 100 ≈ 20%. Change the haematocrit or the GFR. [[K1 s. 317]]</p>
    <p class="viz-foot">Schematic flow ribbon; the example values are from the book, those obtained with the slider are calculated.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The calculation has three steps: multiply the renal blood flow by the plasma fraction (1 − haematocrit), divide GFR by the resulting glomerular plasma flow, and multiply by 100. In the book's example the blood flow is 1000 mL/min, the haematocrit 0.4 and the GFR 125 mL/min. [[K1 s. 317]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d68-p1">
  <h2>In Part I</h2>
  <p class="intro">What is asked in MTFs: the layers of the barrier and the kDa thresholds, the effect of charge and protein binding, the fractions reabsorbed in the PCT, the Tmax of glucose and glycosuria in pregnancy, the organic anion and cation transporters, the clearance formula, the Starling values, GFR markers and the filtration fraction. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz68-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz68-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz68-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d68-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"What is GFR and what does it depend on? How do you measure or estimate GFR in the clinic, and what are the limitations of creatinine clearance?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition.</b> The volume of fluid passing from the glomerular capillaries into the tubules per unit time; in the adult 125 mL/min, 180 L/day. [[K1 s. 315]]</li>
    <li><b>Barrier.</b> Fenestrated endothelium, basement membrane, podocytes; &lt; 7 kDa free, 7–70 kDa partial, &gt; 70 kDa does not pass; negative charge repels albumin, protein-bound drug is not filtered. [[K1 s. 313]]</li>
    <li><b>Starling.</b> GFR = K<sub>f</sub> × [(P<sub>i</sub> − P<sub>o</sub>) − (π<sub>i</sub> − π<sub>o</sub>)] = K<sub>f</sub> × [(48 − 10) − (25 − 0)] = K<sub>f</sub> × 13 mmHg. K<sub>f</sub>: pore size and a surface area that varies with the mesangial cells. [[K1 s. 315]]</li>
    <li><b>What changes it.</b> Hypotension changes P<sub>i</sub>, hypoalbuminaemia changes π<sub>i</sub>. Filtration fraction 125/600 ≈ 20%. [[K1 s. 315–317]]</li>
    <li><b>Principle of measurement.</b> Clearance = U × V / P; the clearance of a substance that is freely filtered and neither reabsorbed nor secreted is the GFR. Inulin is the gold standard but invasive. [[K1 s. 315–316]]</li>
    <li><b>Creatinine.</b> Production depends on muscle mass (Cockcroft–Gault). Secretion accounts for 10–20% of excreted creatinine, so creatinine clearance overestimates GFR, and the error grows in advanced failure; plasma creatinine alone can stay normal even when GFR falls by 50%. Urea is misleading; cystatin C is promising. [[K1 s. 316]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Draw a glomerular capillary and Bowman's space; write P<sub>i</sub> 48 and π<sub>i</sub> 25 inside the capillary and P<sub>o</sub> 10 and π<sub>o</sub> 0 in the space, show the direction of the arrows and calculate the net 13 mmHg. Add the three-layered barrier below it.</div>
    <div class="note plain"><b>Likely follow-up questions.</b> Why is albumin not filtered? At what plasma level does glucose appear in the urine, and why earlier in pregnancy? Why does probenecid raise the level of penicillin? Calculate the filtration fraction. How do peritoneal dialysis and haemofiltration imitate "filtering" and "reabsorption"? All the answers are in the sections above. [[K1 s. 313–317]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d68-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Barrier: fenestrated endothelium + basement membrane + podocytes. &lt; 7 kDa free, 7–70 kDa partial, &gt; 70 kDa (IgG ≈ 150 kDa) none; albumin is 67 kDa but is retained because of its charge. [[K1 s. 313]]</li>
    <li>Acidic drugs bind to albumin, basic drugs to α₁-acid glycoprotein; the bound fraction is not filtered. [[K1 s. 313]]</li>
    <li>PCT: Na⁺, K⁺, Cl⁻, water 67%; HCO₃⁻ 85%; glucose and amino acids 100%. The basolateral Na⁺/K⁺-ATPase drives SGLT2 and the Na⁺/H⁺ counter-transporter; water returns passively. [[K1 s. 313–314]]</li>
    <li>Glucose Tmax ≈ 300 mg/min, threshold ≈ 12 mmol/L; the rise in GFR in pregnancy lowers the threshold. [[K1 s. 314]]</li>
    <li>Organic anion transporter: uric acid, penicillin, probenecid, aspirin (probenecid reduces penicillin clearance). Organic cation transporter: creatinine, catecholamines, morphine. [[K1 s. 314]]</li>
    <li>Clearance = U × V / P. GFR 125 mL/min (180 L/day); net filtration pressure (48 − 10) − (25 − 0) = 13 mmHg. [[K1 s. 315]]</li>
    <li>Inulin is the gold standard; creatinine clearance overestimates GFR because secretion accounts for 10–20% of excreted creatinine; urea is misleading; cystatin C is promising. [[K1 s. 316]]</li>
    <li>RRT: peritoneal dialysis, intermittent haemodialysis, continuous haemofiltration, and best of all transplantation. Filtration fraction 125/600 ≈ 20%. [[K1 s. 316–317]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="68"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/67">← Chapter 67 · Renal function, anatomy and blood flow</a>
    <a href="#/dersler/fizyoloji/69">Next: Chapter 69 · Renal regulation of water and electrolyte balance →</a>
  </nav>
</section>`,
};
