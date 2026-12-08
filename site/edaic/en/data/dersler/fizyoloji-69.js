/* Fizyoloji Bölüm 69 · Su ve elektrolit dengesinin böbrekte düzenlenmesi (K1 İngilizce baskı s. 318–328).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz69-1'] = {
  no: 1, kok: 'For body fluid compartments and osmolarity:', kagit: 'Paper A · physiology, Chapter 69', kaynak: '[[K1 s. 318–320]]',
  onermeler: [
    { t: 'In a 70 kg man, intracellular fluid is about 14 L.', d: false, n: 'False. Total body water is 42 L; two-thirds (28 L) is intracellular and one-third (14 L) is extracellular fluid. [[K1 s. 318]]' },
    { t: 'To measure extracellular fluid volume, you need an indicator such as thiosulphate that crosses the capillary endothelium but not the cell membrane.', d: true, n: 'True. Plasma volume is measured with an indicator that does not cross the endothelium (labelled albumin). Total body water is measured with one that distributes throughout body water (deuterated water). [[K1 s. 318]]' },
    { t: 'Osmolality is the number of osmoles per kilogram of solvent and is independent of temperature.', d: true, n: 'True. The mass of the solvent does not change with temperature; osmolality is measured in the laboratory by freezing point depression. [[K1 s. 319]]' },
    { t: 'When 1 mol of glucose dissolves in water it gives 2 Osmol of osmotically active particles.', d: false, n: 'False. Glucose does not dissociate into ions and gives 1 Osmol; 1 mol of NaCl dissociates completely and gives 2 Osmol. [[K1 s. 319]]' },
    { t: 'Methanol and ethylene glycol poisoning raise the osmolar gap.', d: true, n: 'True. Osmolar gap = measured osmolality − calculated osmolarity; alcohol, hypertriglyceridaemia, methanol and ethylene glycol add unmeasured osmotically active particles. [[K1 s. 319]]' },
  ],
};
VERI.sorular['fiz69-2'] = {
  no: 2, kok: 'For ADH, the medullary osmolar gradient and related disorders:', kagit: 'Paper A · physiology, Chapter 69', kaynak: '[[K1 s. 320–323]]',
  onermeler: [
    { t: 'ADH is synthesised in and secreted from the anterior pituitary.', d: false, n: 'False. ADH is synthesised in the hypothalamus, transported along nerve axons to the posterior pituitary, stored in granules and secreted from there. [[K1 s. 320]]' },
    { t: 'ADH binds to the V2 receptor in the collecting duct and inserts aquaporin 2 into the luminal membrane via cAMP.', d: true, n: 'True. Without ADH the luminal wall of the collecting duct is impermeable to water; aquaporin 2 allows water to pass into the high-osmolarity medulla. [[K1 s. 320]]' },
    { t: 'The thin descending limb of the loop of Henle is permeable to ions and impermeable to water.', d: false, n: 'False. The thin descending limb is permeable to water and relatively impermeable to ions and urea; both ascending limbs are impermeable to water. [[K1 s. 320]]' },
    { t: 'The osmolarity of blood leaving the vasa recta is about 1200 mOsmol/L.', d: false, n: 'False. The hairpin arrangement and slow flow allow almost complete equilibration; the osmolarity of blood leaving the vasa recta is close to normal (about 320 mOsmol/L) and the gradient is not washed out. [[K1 s. 323]]' },
    { t: 'In nephrogenic diabetes insipidus, urine osmolarity is inappropriately low and plasma osmolarity is high.', d: true, n: 'True. The findings are the same as in central DI; the difference is the mechanism: the collecting duct does not respond to circulating ADH (e.g. during lithium treatment). [[K1 s. 323]]' },
  ],
};
VERI.sorular['fiz69-3'] = {
  no: 3, kok: 'For renal handling of Na⁺ and K⁺:', kagit: 'Paper A · physiology, Chapter 69', kaynak: '[[K1 s. 323–328]]',
  onermeler: [
    { t: 'About 60% of filtered Na⁺ is reabsorbed in the proximal tubule and 30% in the loop of Henle.', d: true, n: 'True. By the time the filtrate reaches the DCT, about 90% of Na⁺ has been reabsorbed; the DCT reabsorbs 5% and the collecting duct 1–2%. [[K1 s. 323–324]]' },
    { t: 'Thiazides block the Na⁺/K⁺/2Cl⁻ cotransporter in the thick ascending limb.', d: false, n: 'False. That is the action of loop diuretics (furosemide, bumetanide); thiazides block the Na⁺/Cl⁻ cotransporter in the early DCT. [[K1 s. 325]]' },
    { t: 'Because the kidney must excrete about 600 mOsmol of waste per day, the minimum daily urine volume is about 500 mL.', d: true, n: 'True. Urine can be concentrated to at most 1200 mOsmol/L: 600 / 1200 = 0.5 L. Allowing for insensible losses, the minimum daily water intake is 1000 mL. [[K1 s. 325]]' },
    { t: 'β₂-adrenoceptor stimulation drives K⁺ into cells.', d: true, n: 'True. This is one reason why hypokalaemia is seen in the acute stress response and with salbutamol; α-adrenoceptor stimulation, in contrast, moves K⁺ out of cells. [[K1 s. 326]]' },
    { t: 'Plasma K⁺ is regulated mainly by K⁺ secretion in the distal tubule and collecting duct.', d: true, n: 'True. Almost all filtered K⁺ is reabsorbed in the PCT and loop of Henle regardless of total body K⁺ stores. Distal secretion regulates plasma K⁺. [[K1 s. 326]]' },
  ],
};

const D69_NAV = [
  ['d69-bolme', 'Fluid compartments'], ['d69-hacim', 'Plasma volume and Na⁺'], ['d69-osmol', 'Osmolarity'], ['d69-tonisite', 'Tonicity'],
  ['d69-adh', 'Osmolarity and ADH'], ['d69-carpan', 'Countercurrent multiplier'], ['d69-vasa', 'Vasa recta and urea'], ['d69-di', 'DI and SIADH'],
  ['d69-na', 'Na⁺ excretion'], ['d69-diuretik', 'Diuretics'], ['d69-hipo', 'Low plasma volume'], ['d69-oncelik', 'Osmolarity or volume?'],
  ['d69-hiper', 'High plasma volume'], ['d69-k', 'K⁺ balance'], ['d69-kbobrek', 'K⁺ in the kidney'], ['d69-kklinik', 'Hyper- and hypokalaemia'],
  ['d69-p1', 'Part I'], ['d69-p2', 'Part II'], ['d69-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/69'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 6 · Chapter 69', baslik: 'Renal regulation of water and electrolyte balance',
  lede: 'The body has no water pump: the kidney regulates water volume with Na⁺, osmolarity with ADH and the steep medullary osmolar gradient, and K⁺ by distal secretion. For the anaesthetist, this is relevant to hypovolaemia, diuretic use, hyponatraemia and potassium disorders. [[K1 s. 318–328]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D69_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d69-bolme">
  <h2>How is body water distributed and how is it measured?</h2>
  <p class="intro">Water is the most abundant component of the body: on average 60% of body weight; this proportion varies with sex, body build and age. [[K1 s. 318]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Compartments and choice of indicator in a 70 kg man</h3></div>
    <div data-viz="f69_bolme"></div>
    <p class="viz-cap" aria-live="polite"><b>Total body water 42 L.</b> 28 L intracellular, 14 L extracellular (10 L interstitial, 3 L plasma, 1 L transcellular). Choose an indicator. [[K1 s. 318]]</p>
    <p class="viz-foot">Box areas are proportional to volume; the values are the book's rounded figures.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Since 1 kg of water is 1 L, total body water in a 70 kg man is 42 L. One fifth of the extracellular fluid (ECF) is plasma and a small part is transcellular fluid such as cerebrospinal fluid, ocular fluid and joint fluid; the rest is interstitial fluid, in which capillaries and cells exchange nutrients and waste. [[K1 s. 318]]</p>
    <p>Compartments are measured by the <b>indicator dilution</b> method: a known amount of a substance is given, time is allowed for it to distribute through the compartment, and its concentration is measured. The key is to choose an indicator whose permeability lets it enter only the desired compartment. Intracellular fluid (ICF) and interstitial volume cannot be measured directly; they are calculated by difference: interstitial = ECF − plasma, ICF = total water − ECF. [[K1 s. 318]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d69-hacim">
  <h2>Plasma volume is regulated by Na⁺</h2>
  <p class="intro">The body cannot move water directly between compartments, because there is no water pump; ECF volume is therefore adjusted by controlling the movement of Na⁺, which drags water along with it. [[K1 s. 318–319]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Na⁺ balance and ECF volume</h3></div>
    <div data-viz="f69_nadenge"></div>
    <p class="viz-cap" aria-live="polite"><b>Balance.</b> Na⁺ intake equals the sum of extrarenal losses and renal excretion; ECF volume is constant. Change renal excretion. [[K1 s. 319]]</p>
    <p class="viz-foot">Schematic balance; the Na⁺ amounts are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Both low and high intravascular volumes can cause harm. A low blood volume reduces venous return, preload and cardiac output; systemic hypotension and organ ischaemia follow. An excess volume stretches the cardiac muscle cells and can precipitate left ventricular failure, and causes hypertension, which damages organs such as the kidney, heart and retina. [[K1 s. 318]]</p>
    <p>Na⁺ is the main cation of the ECF; together with its accompanying anions it accounts for more than 90% of the osmotic activity of the body. Na⁺ concentration is the balance of dietary or intravenous intake, extrarenal loss (sweat, faeces) and renal excretion. Because the kidney can vary Na⁺ excretion over a wide range, it is the kidney that mainly regulates plasma and ECF volume: net renal Na⁺ loss shrinks the ECF, net gain expands it. [[K1 s. 318–319]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d69-osmol">
  <h2>Molarity, osmolarity, osmolality and the osmolar gap</h2>
  <p class="intro">Osmolarity is the number of osmotically active particles per unit volume, osmolality per unit mass; the difference between the two reveals an unmeasured substance. [[K1 s. 319]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Bedside osmolarity and the osmolar gap</h3></div>
    <div data-viz="f69_osmol"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> Na⁺ 140, K⁺ 4, glucose 5, urea 5 mmol/L → calculated osmolarity 298 mOsmol/L; the measured osmolality is close to this, no gap. Change the values or choose a scenario. [[K1 s. 319]]</p>
    <p class="viz-foot">The formula is from the book; the example values and the added osmoles in the scenarios are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Molarity</b> is the moles of dissolved substance per litre of solution, i.e. concentration. <b>Osmolarity</b> is the moles of particles able to exert osmotic pressure (osmoles) per litre of solution. 1 mol of NaCl dissociates completely into Na⁺ and Cl⁻ and gives 2 Osmol; 1 mol of glucose, which does not dissociate, gives 1 Osmol. Bedside estimate: osmolarity = 2[Na⁺] + 2[K⁺] + [glucose] + [urea] (mmol/L); the cations are multiplied by two for their accompanying anions, some of which are not measured routinely. [[K1 s. 319]]</p>
    <p>The problem with osmolarity is that the volume of the solvent changes with temperature and when solute is added. <b>Osmolality</b> (osmoles per kilogram of solvent) depends on the mass of the solvent, so it is independent of temperature and of the weight of the solute; it is measured in the laboratory by freezing point depression. In a normal patient the two are numerically close and are used interchangeably. <b>Osmolar gap</b> = measured osmolality − calculated osmolarity; if it is high, the plasma contains osmotically active particles that are not included in the calculation: alcohol intoxication, hypertriglyceridaemia, methanol and ethylene glycol poisoning. [[K1 s. 319]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d69-tonisite">
  <h2>Tonicity: why is osmolarity so tightly controlled?</h2>
  <p class="intro">Tonicity is the response of intracellular water to the osmolarity of the surrounding ECF: it shrinks or swells the cell. [[K1 s. 319]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>What happens to a red cell in each solution?</h3></div>
    <div data-viz="f69_tonisite"></div>
    <p class="viz-cap" aria-live="polite"><b>Isotonic ECF.</b> Water entry and exit are in balance; cell size does not change. Choose a solution. [[K1 s. 319]]</p>
    <p class="viz-foot">Schematic cell; the swelling scale and the hypertonic/hypotonic values are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>If the ECF is isotonic the cell stays the same; if hypertonic, water leaves by osmosis and the cell shrinks; if hypotonic, water enters and the cell swells. [[K1 s. 319]]</p>
    <p><b>Clinical importance.</b> Giving sterile water into a peripheral vein acutely lowers the osmolarity of venous blood; red cells take up water in the hypotonic medium, swell and haemolyse once they exceed their limited capacity for extra water. This is why 5% dextrose is given instead of sterile water: its osmolarity is 278 mOsmol/L (plasma 285–295 mOsmol/L), so it is approximately isotonic. Once the glucose is metabolised the effect is the same as giving free water, but osmolarity does not fall acutely. [[K1 s. 319–320]]</p>
    <p>Severe hyponatraemia is usually accompanied by a fall in plasma osmolarity, and all cells swell. Swelling is most dangerous in the brain because the skull is rigid: cerebral oedema can cause raised intracranial pressure, seizures, altered consciousness and brainstem herniation. [[K1 s. 320]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d69-adh">
  <h2>Plasma osmolarity is controlled by ADH feedback</h2>
  <p class="intro">Osmolarity is held constant by a feedback loop whose sensor is in the hypothalamus; its effect in the kidney is that ADH makes the collecting duct permeable to water. [[K1 s. 320]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>From plasma osmolarity to urine: the ADH loop</h3></div>
    <div data-viz="f69_adh"></div>
    <p class="viz-cap" aria-live="polite"><b>Set point (290 mOsmol/L).</b> Osmoreceptors quiet; ADH basal, little aquaporin 2 in the collecting duct. Change plasma osmolarity. [[K1 s. 320]]</p>
    <p class="viz-foot">Schematic; the ADH level and the number of aquaporins are representative, the set point of 285–295 mOsmol/L is from the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>The loop.</b> The sensors are the osmoreceptors in the organum vasculosum of the lamina terminalis and the subfornical organ of the hypothalamus; they detect even a 1% change in plasma osmolarity. The control centre is the hypothalamus; the set point is 285–295 mOsmol/L. When osmolarity rises, two effectors act: thirst increases water intake and the kidney reduces water excretion. ADH (arginine vasopressin) is synthesised in the hypothalamus, transported along nerve axons to the posterior pituitary, stored in granules and released from there into the circulation. If osmolarity falls, thirst decreases, ADH is suppressed and more water is excreted. [[K1 s. 320]]</p>
    <p><b>In the collecting duct.</b> Normally the luminal wall of the collecting duct is impermeable to water; the filtrate arriving here from the DCT becomes urine. ADH binds to the V2 receptor and signals via the second messenger cAMP to trigger insertion of aquaporin 2 water channels into the luminal membrane; water moves by osmosis from the low-osmolarity filtrate into the high-osmolarity medulla and less water is excreted. The key to this is the very high medullary osmolarity created by the countercurrent mechanism of the loop of Henle and urea cycling. [[K1 s. 320–321]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book gives osmoreceptor sensitivity as 1% here and as 2–3% in the priority section. Both mean "much more sensitive than volume sensors"; if a single figure is asked in the exam, knowing the 1–3% range is enough.</div>
</section>

<section class="wrap blk ders-sec" id="d69-carpan">
  <h2>Medullary osmolar gradient: the countercurrent multiplier</h2>
  <p class="intro">The different water permeability of the two limbs of the loop of Henle and the ion pump of the thick ascending limb create a gradient in the medulla rising from 300 mOsmol/L in the cortex to 1200 mOsmol/L at the tip. [[K1 s. 320–321]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>How is the gradient built in six steps?</h3></div>
    <div data-viz="f69_carpan"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Start.</b> Because the PCT reabsorbs water, ions, amino acids and glucose together, the fluid entering the loop has the same osmolarity as plasma: 300 mOsmol/L everywhere. Press "Next". [[K1 s. 321]]</p>
    <p class="viz-foot">The numbers in the intermediate steps are example values from the book's figure (mOsmol/L); 300 and 1200 are the real end values.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The loop of Henle connects the PCT to the DCT in the medulla and has three functional parts. The <b>thin descending limb</b> is permeable to water and relatively impermeable to ions and urea. The <b>thin ascending limb</b> is permeable to ions and urea and impermeable to water; this separates ion and water movement. The <b>thick ascending limb</b> is also impermeable to water and in addition transports ions with the luminal Na⁺/K⁺/2Cl⁻ cotransporter; the energy is supplied by the basolateral Na⁺/K⁺-ATPase (secondary active transport). [[K1 s. 320–321]]</p>
    <p>Because the ascending limbs do not allow water through, the ion pump has two consequences: the filtrate entering the DCT becomes hypo-osmolar and the medullary interstitium becomes hyperosmolar. Water in the descending limb is drawn into this concentrated interstitium and the remaining filtrate becomes concentrated; as the cycle repeats, the difference is multiplied along the loop. [[K1 s. 321]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d69-vasa">
  <h2>The vasa recta preserve the gradient; urea provides half of it</h2>
  <p class="intro">The metabolically very active loop of Henle must be well perfused; but a vessel running straight through the medulla would carry away solutes and wash out the gradient. [[K1 s. 321]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Straight vessel or hairpin?</h3></div>
    <div data-viz="f69_vasa"></div>
    <p class="viz-cap" aria-live="polite"><b>Hairpin (vasa recta).</b> The descending vessel takes up ions and gives up water, the ascending vessel takes up water and gives up ions; blood leaves the medulla at about 320 mOsmol/L and the gradient is not disturbed. Try the straight vessel. [[K1 s. 321–323]]</p>
    <p class="viz-foot">Schematic; the intermediate osmolarity values are representative, 300, 1200 and 320 mOsmol/L are from the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The solution is a special blood supply. The vasa recta are branches of the efferent arterioles; they follow the loop of Henle deep into the medulla, turn in a hairpin and come back up: blood flows "countercurrent". Because the blood flows slowly enough, it equilibrates almost completely with the interstitium; the medullary gradient is disturbed very little. [[K1 s. 321–323]]</p>
    <p><b>Urea.</b> As the end product of nitrogen metabolism, it is made in the liver, freely filtered at the glomerulus and reabsorbed along the tubule. About 40% of filtered urea is excreted in the urine; the remaining urea provides about half of the osmolarity of the medullary interstitium. [[K1 s. 323]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d69-di">
  <h2>Clinical importance: diabetes insipidus and SIADH</h2>
  <p class="intro">The hypothalamus, which senses osmolarity and triggers ADH secretion, can be damaged, for example after head trauma; the result is either ADH deficiency or excess. [[K1 s. 323]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Where is the problem in the ADH axis?</h3></div>
    <div data-viz="f69_di"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> The posterior pituitary secretes ADH as needed; urine osmolarity is appropriate for the plasma osmolarity. Choose a condition. [[K1 s. 323]]</p>
    <p class="viz-foot">Schematic; arrows show only the direction of change.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Central diabetes insipidus (DI):</b> the posterior pituitary does not secrete enough ADH and the collecting duct does not reabsorb water. Clinically there are large volumes of excessively dilute urine and signs of hypovolaemia; biochemically there are hypernatraemia, high plasma osmolarity and inappropriately low urine osmolarity. <b>Nephrogenic DI</b> (e.g. lithium therapy) is identical clinically and biochemically, but the collecting duct does not respond to circulating ADH. [[K1 s. 323]]</p>
    <p><b>Syndrome of inappropriate ADH secretion (SIADH):</b> circulating ADH is greater than needed to maintain normal osmolarity; the source is the posterior pituitary or an ectopic focus such as small cell lung cancer. Excess water is reabsorbed. The clinical picture is hyponatraemia (headache, nausea, confusion, seizures, coma), sometimes with fluid overload; biochemically there are hyponatraemia and low plasma osmolarity, yet urine osmolarity is inappropriately high. [[K1 s. 323]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d69-na">
  <h2>How does the kidney regulate Na⁺ excretion?</h2>
  <p class="intro">The kidney filters 180 L of plasma containing Na⁺ per day, yet urine is about 1.5 L/day; most of the Na⁺ and, with it, water is reabsorbed, and excretion is regulated in two ways. [[K1 s. 323]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Na⁺ along the nephron: how much does each segment reabsorb?</h3></div>
    <div data-viz="f69_nefron"></div>
    <p class="viz-cap" aria-live="polite"><b>Filtered Na⁺ = 100%.</b> Touch a nephron segment or follow the filtrate with "Play". [[K1 s. 323–324]]</p>
    <p class="viz-foot">Schematic nephron; the percentages are from the book, the remaining Na⁺ bar is to scale.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Change in GFR.</b> When plasma volume is high, GFR rises, more Na⁺ reaches the nephron and is excreted. Perhaps more importantly, when volume is low, GFR falls and Na⁺ is conserved. <b>Change in reabsorption</b> is the main mechanism at work in euvolaemia. [[K1 s. 323]]</p>
    <p><b>Bulk reabsorption (PCT and loop).</b> In the PCT about 60% of filtered Na⁺ is reabsorbed; the basolateral Na⁺/K⁺-ATPase keeps intracellular Na⁺ low, and Na⁺ enters from the lumen by passive diffusion, by cotransport with molecules such as glucose and by countertransport with H⁺ (Chapter 70). About 30% is reabsorbed in the loop of Henle via the Na⁺/K⁺/2Cl⁻ cotransporter; by the time the DCT is reached, 90% has been reabsorbed. [[K1 s. 323]]</p>
    <p><b>Fine tuning (DCT and collecting duct).</b> Here too intracellular Na⁺ is kept low by the basolateral pump; aldosterone controls its passage across the luminal membrane in two ways. In the DCT, 5% is reabsorbed via the luminal Na⁺/Cl⁻ cotransporter; aldosterone determines the number of cotransporters. In the late DCT and collecting duct (1–2%), aldosterone promotes Na⁺ and water reabsorption, coupled with K⁺ secretion by principal cells and H⁺ secretion by intercalated cells. The Na⁺ excreted is variable; in severe hypovolaemia urine Na⁺ falls below 20 mmol/L. [[K1 s. 323–324]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d69-diuretik">
  <h2>Clinical importance: where do diuretics act?</h2>
  <p class="intro">A diuretic is a drug that increases urine production; the classes act at different sites in the nephron and their effects can be deduced from the job of that site. [[K1 s. 325]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Five diuretic classes, five targets</h3></div>
    <div data-viz="f69_diuretik"></div>
    <p class="viz-cap" aria-live="polite">Choose a diuretic class; the site of action in the nephron and the change in excretion are shown. [[K1 s. 324–325]]</p>
    <p class="viz-foot">Schematic nephron (same as the Na⁺ map); arrow directions show the direction of change.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>Class (example)</th><th>Site and mechanism of action</th></tr></thead>
      <tbody>
        <tr><td><b>Osmotic</b> (mannitol)</td><td>Freely filtered at the glomerulus and not reabsorbed; filtrate osmolarity rises, less water is reabsorbed and urine volume increases.</td></tr>
        <tr><td><b>Carbonic anhydrase inhibitor</b> (acetazolamide)</td><td>CA in the PCT is needed for HCO₃⁻ reabsorption (Chapter 70); inhibition increases HCO₃⁻ excretion.</td></tr>
        <tr><td><b>Loop</b> (furosemide, bumetanide)</td><td>The Na⁺/K⁺/2Cl⁻ cotransporter in the thick ascending limb is blocked; Na⁺, K⁺ and Cl⁻ are not reabsorbed and the countercurrent mechanism that builds the medullary gradient is also disrupted: very effective.</td></tr>
        <tr><td><b>Thiazide</b> (bendroflumethiazide)</td><td>Blocks the Na⁺/Cl⁻ cotransporter in the early DCT.</td></tr>
        <tr><td><b>K⁺-sparing</b> (spironolactone, amiloride)</td><td>Spironolactone blocks the aldosterone receptor in the DCT and collecting duct: Na⁺ excretion increases, H⁺ and K⁺ excretion decrease. Amiloride blocks Na⁺ channels at the same site; the biochemical effect is similar.</td></tr>
      </tbody>
    </table></div>
    <p style="margin-top:10px">Source: [[K1 s. 325]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d69-hipo">
  <h2>Response to low plasma volume</h2>
  <p class="intro">In hypovolaemia, low-pressure receptors stimulate thirst and trigger the release of three hormones (noradrenaline, ADH, renin); all three promote renal Na⁺ and water retention. [[K1 s. 324]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The hypovolaemia chain, step by step</h3></div>
    <div data-viz="f69_hipo"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Sensing.</b> Low-pressure mechanoreceptors in the atria of the heart and the pulmonary vessels, which monitor stretch, are stretched less as venous return falls. Press "Next". [[K1 s. 324]]</p>
    <p class="viz-foot">Schematic flow; the calculation in the last step is from the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>When stimulation of the right atrial stretch receptors decreases, ANP and BNP secretion falls; afferent nerve impulses go to the medulla oblongata and hypothalamus. <b>Noradrenaline</b> constricts the afferent and efferent arterioles; renal blood flow, GFR and Na⁺ excretion fall. <b>Renin</b> is released by sympathetic stimulation from the medulla oblongata and by low filtrate Na⁺ sensed by the juxtaglomerular apparatus; it leads to the production of angiotensin II and aldosterone (Chapter 68). Angiotensin II increases Na⁺ reabsorption in the PCT and lowers GFR by constricting the afferent and efferent arterioles. Aldosterone increases Na⁺ and water reabsorption and K⁺ and H⁺ secretion in the DCT and collecting duct. <b>ADH</b> makes the collecting duct permeable to water, and the medullary gradient is used for water reabsorption. [[K1 s. 324–325]]</p>
    <p>The result is that fluid is conserved by reducing renal Na⁺ excretion. But there is a floor: urine can be concentrated at most to the level of the inner medulla, 1200 mOsmol/L, and about 600 mOsmol of osmotically active waste must be excreted per day; the minimum urine volume is 600 / 1200 = 500 mL/day. A further 500 mL or so is lost per day through sweat, faeces and breathing (insensible losses); for euvolaemia, at least 1000 mL of water per day must be taken in. [[K1 s. 325]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d69-oncelik">
  <h2>Priority for ADH: osmolarity or volume?</h2>
  <p class="intro">ADH regulates both osmolarity and plasma volume; when the two conflict, osmolarity wins for small deviations and volume wins for large volume losses. [[K1 s. 325]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Which stimulus switches ADH on first?</h3></div>
    <div data-viz="f69_oncelik"></div>
    <p class="viz-cap" aria-live="polite"><b>Two thresholds.</b> Osmoreceptors respond to a 2–3% change in osmolarity, volume receptors and baroreceptors only to a 7–10% change in blood volume. Move the sliders. [[K1 s. 325]]</p>
    <p class="viz-foot">Schematic response curves; only the thresholds are from the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>To control the volume and composition of plasma fully, the two would have to be regulated separately, but the mechanisms overlap. Even a small change in osmolarity can be catastrophic by swelling brain cells inside the closed skull; a small change in volume, however, is well tolerated thanks to the highly compliant venous circulation, which acts as a blood reservoir. [[K1 s. 325]]</p>
    <p>So osmolarity is protected first, even if it disturbs volume: when hypertonic saline is given intravenously, ADH is secreted despite the increase in volume and water is retained to correct osmolarity. When the loss exceeds 7%, volume regulation takes precedence because of the danger of tissue ischaemia. [[K1 s. 325]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d69-hiper">
  <h2>Response to high plasma volume</h2>
  <p class="intro">In hypervolaemia, stretched atrial and pulmonary vessel receptors reduce the release of hormones that respond to hypovolaemia and the heart releases natriuretic peptides; the result is greater excretion of Na⁺ and water. [[K1 s. 325–326]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The four renal effects of ANP and BNP</h3></div>
    <div data-viz="f69_anp"></div>
    <p class="viz-cap" aria-live="polite">Touch an effect; its site in the glomerulus and nephron is highlighted. All of them increase Na⁺ excretion. [[K1 s. 326]]</p>
    <p class="viz-foot">Schematic glomerulus and nephron.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>The afferent output of the stretch receptors to the medulla oblongata decreases, noradrenaline, ADH and renin release fall; more Na⁺ and water are excreted in the urine. The volume increase relatively dilutes plasma proteins and lowers oncotic pressure; the Starling forces in the glomerular capillaries change in the direction that increases the filtration fraction. [[K1 s. 325–326]]</p>
    <p>ANP is released from the atria and BNP from the ventricles in response to stretch. Their effects are: afferent arteriolar dilatation with efferent arteriolar constriction (glomerular capillary hydrostatic pressure and GFR rise); mesangial cell relaxation (filtration surface area and GFR rise); inhibition of Na⁺ channels in the DCT and collecting duct (Na⁺ reabsorption is directly reduced); inhibition of renin secretion from granular cells and aldosterone secretion from the adrenal. [[K1 s. 326]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d69-k">
  <h2>K⁺ balance: intake and intracellular–extracellular shift</h2>
  <p class="intro">K⁺ is an intracellular ion; the kidney achieves overall balance but slowly, and rapid changes in plasma K⁺ are met by shifts of K⁺ between ICF and ECF. [[K1 s. 326]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>What moves K⁺ into and out of cells</h3></div>
    <div data-viz="f69_kkayma"></div>
    <p class="viz-cap" aria-live="polite"><b>Distribution.</b> 98% of total body K⁺ is in the ICF (150 mmol/L), 2% in the ECF (3.5–5.5 mmol/L). Choose a factor. [[K1 s. 326]]</p>
    <p class="viz-foot">Schematic cell; arrow thicknesses and the values on the meter are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>As the main intracellular ion, K⁺ determines intracellular osmotic pressure; the large concentration difference between ICF and ECF is the source of the resting membrane potential (RMP) (Chapter 51). Plasma K⁺ is the balance of intake, shift between compartments and excretion. [[K1 s. 326]]</p>
    <p><b>Intake.</b> A Western diet contains 70 mmol of K⁺ per day (10 times the requirement) and almost all of it is absorbed. The surge in K⁺ that might be expected after a meal is prevented by insulin released in response to glucose: it stimulates the basolateral Na⁺/K⁺-ATPase and thereby promotes cellular K⁺ uptake. <b>Shift.</b> Insulin drives K⁺ in via the Na⁺/K⁺-ATPase. α-adrenoceptor stimulation moves K⁺ out of cells; local hyperkalaemia in working muscle stimulates glycogenolysis and vasodilatation. β₂ stimulation takes K⁺ in; this is one reason why hypokalaemia is seen in the acute stress response and with salbutamol. In metabolic acidosis most of the excess H⁺ is buffered inside cells, intracellular acidosis impairs the Na⁺/K⁺-ATPase and K⁺ leaks out: hyperkalaemia (Chapter 70). The opposite occurs in metabolic alkalosis. [[K1 s. 326]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d69-kbobrek">
  <h2>K⁺ in the kidney: regulation is by distal secretion</h2>
  <p class="intro">K⁺ is freely filtered and, whether body K⁺ is high or low, almost all of it is reabsorbed in the PCT and loop; plasma K⁺ is regulated by secretion in the DCT and collecting duct. [[K1 s. 326]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The nephron at low and at normal/high K⁺</h3></div>
    <div data-viz="f69_kbobrek"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal/high K⁺.</b> The PCT reabsorbs 60% and the loop 30%; the DCT secretes 10–50% and the collecting duct 5–30%; up to 80% of the filtered load is excreted. Change the state. [[K1 s. 326–327]]</p>
    <p class="viz-foot">Percentages are from the book's figure (relative to filtered K⁺).</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Proximal reabsorption occurs by diffusion in the PCT and via the Na⁺/K⁺/2Cl⁻ cotransporter in the loop. When plasma K⁺ is low, the kidney retains as much K⁺ as possible: additional K⁺ is reabsorbed in the DCT, probably via the H⁺/K⁺-ATPase, and up to 99% is recovered overall. When plasma K⁺ is high, the adrenal cortex is directly stimulated to secrete aldosterone; aldosterone promotes Na⁺ and water reabsorption and K⁺ and H⁺ secretion in the DCT and collecting duct. [[K1 s. 326]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d69-kklinik">
  <h2>Clinical importance: hyperkalaemia and hypokalaemia</h2>
  <p class="intro">Both disorders alter the RMP: hyperkalaemia depolarises the membrane and leads to fatal arrhythmia, hypokalaemia hyperpolarises it and leads to muscle weakness. [[K1 s. 326–327]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Plasma K⁺, ECG and treatment</h3></div>
    <div data-viz="f69_kklinik"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal (4.5 mmol/L).</b> ECG normal. Change K⁺ or, in hyperkalaemia, choose a treatment. [[K1 s. 326–328]]</p>
    <p class="viz-foot">Schematic ECG; the thresholds (&gt; 6 and &lt; 3 mmol/L) are from the book, the order of wave changes by K⁺ value is representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Hyperkalaemia</b> (significant: K⁺ &gt; 6 mmol/L) can cause arrhythmias such as ventricular fibrillation; the ECG typically shows tall, peaked T waves followed by QRS widening. Its common causes are acute renal failure and severe metabolic acidosis; drugs (spironolactone, suxamethonium), Addison's disease and cell breakdown (haemolysis, rhabdomyolysis) also cause it. [[K1 s. 326–327]]</p>
    <p><b>Treatment</b> is partly to shift K⁺ into cells. Calcium (e.g. 10 mL of 10% calcium chloride) is given for cardioprotection: Ca²⁺ binds to the outer surface of the membrane and creates a local density of positive charge, the intracellular voltage becomes relatively more negative and the RMP is stabilised (Chapter 51). Insulin/dextrose increases cellular K⁺ uptake, and salbutamol moves K⁺ into the cell through its β₂ effect. If hyperkalaemia coexists with metabolic acidosis, sodium bicarbonate may be useful: when ECF pH rises, H⁺ held in the cell comes out and K⁺ goes in. The last three do not change total body K⁺; in the longer term K⁺ must be removed from the body with calcium resonium (an ion-exchange resin) or haemodialysis/haemofiltration. [[K1 s. 327]]</p>
    <p><b>Hypokalaemia</b> (significant: K⁺ &lt; 3 mmol/L) makes it harder for the membrane to depolarise: muscle weakness and myalgia, and if severe flaccid paralysis and respiratory failure. The ECG shows flattened or inverted T waves, a prolonged PR interval, U waves and ST depression. The differential diagnosis is wide: low intake, diarrhoea, alkalosis, Conn's syndrome (an aldosterone-secreting tumour). The anaesthetist is usually called for severe weakness or when K⁺ is needed through a central vein. [[K1 s. 327–328]]</p>
    <p>K⁺ is given enterally or intravenously; rapid intravenous administration carries a risk of ventricular tachyarrhythmia. The safe rate is 10 mmol/h in a peripheral vein and up to 20 mmol/h in a central vein with appropriate monitoring. Half of patients with significant hypokalaemia also have significant hypomagnesaemia (the loss mechanisms are similar); since Mg²⁺ is needed for the normal function of the Na⁺/K⁺-ATPase, hypokalaemia is resistant to treatment while hypomagnesaemia is present, and both must be treated. [[K1 s. 328]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The protective effect of calcium in hyperkalaemia is now mostly explained by its raising the threshold potential and restoring the difference between the RMP and the threshold; the RMP itself does not change appreciably. Calcium does not lower K⁺, it only buys time.</div>
</section>

<section class="wrap blk ders-sec" id="d69-p1">
  <h2>In Part I</h2>
  <p class="intro">What is asked in MTF: compartment volumes and indicators in a 70 kg man, the osmolarity–osmolality distinction and the causes of an osmolar gap, tonicity and 5% dextrose, the site of synthesis of ADH and the V2/aquaporin 2 mechanism, the permeability of the parts of the loop of Henle, the vasa recta, the biochemistry of DI and SIADH, Na⁺ percentages along the nephron, the site of action of diuretics, the minimum urine volume, K⁺ shifts and hyper/hypokalaemia. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz69-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz69-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz69-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d69-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"How is plasma osmolarity regulated? How does the kidney make concentrated urine?"</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Definition.</b> Osmolarity = osmoles per litre of solution; bedside 2[Na⁺] + 2[K⁺] + [glucose] + [urea]; normal 285–295 mOsmol/L. Why it matters: tonicity, cerebral oedema in hyponatraemia. [[K1 s. 319–320]]</li>
    <li><b>Feedback loop.</b> Sensor: osmoreceptors in the OVLT and subfornical organ (1% change). Centre: hypothalamus. Effectors: thirst and ADH. [[K1 s. 320]]</li>
    <li><b>ADH.</b> Synthesis in the hypothalamus, transport along axons to the posterior pituitary, storage in granules, release when osmolarity rises. [[K1 s. 320]]</li>
    <li><b>Collecting duct.</b> V2 → cAMP → aquaporin 2 in the luminal membrane; water moves into the medulla, urine is concentrated. Without ADH the duct is impermeable to water. [[K1 s. 320]]</li>
    <li><b>Medullary gradient.</b> Descending limb permeable to water, ascending limbs not; Na⁺/K⁺/2Cl⁻ in the thick ascending limb → interstitium from 300 to 1200 mOsmol/L; urea half of the osmolarity; the vasa recta hairpin preserves the gradient (exit ≈ 320). [[K1 s. 320–323]]</li>
    <li><b>Limit and priority.</b> Maximum urine osmolarity 1200 mOsmol/L → at least 500 mL/day for 600 mOsmol of waste. For small changes osmolarity (2–3%) takes priority, with a volume loss of &gt; 7% volume does. [[K1 s. 325]]</li>
    <li><b>Clinical.</b> Central and nephrogenic DI (dilute urine, hypernatraemia); SIADH (hyponatraemia, inappropriately concentrated urine). [[K1 s. 323]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Mark the corticomedullary junction with a horizontal line; draw the loop of Henle as a hairpin and write 300, 600, 900, 1200 in the interstitium from top to bottom. Add arrows "H₂O out" to the descending limb and "Na⁺/K⁺/2Cl⁻ out, water does not pass" to the thick ascending limb; next to it draw the collecting duct and show the arrow "ADH → aquaporin 2 → H₂O". [[K1 s. 320–322]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> How does osmolality differ from osmolarity, and what is the osmolar gap? Why is 5% dextrose given rather than sterile water? Why are loop diuretics so effective? Which hormones are released in hypovolaemia? How would you treat hyperkalaemia? All the answers are in the sections above. [[K1 s. 319–327]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d69-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>70 kg man: total water 42 L = ICF 28 + ECF 14 (interstitial 10, plasma 3, transcellular 1); indicators albumin (plasma), thiosulphate (ECF), ²H₂O (total). [[K1 s. 318]]</li>
    <li>No water pump: ECF volume is regulated by renal Na⁺ excretion; Na⁺ and its anion account for more than 90% of osmotic activity. [[K1 s. 318–319]]</li>
    <li>Osmolarity is per litre of solution, osmolality per kg of solvent (independent of temperature, freezing point); gap: alcohol, triglyceride, methanol, ethylene glycol. 5% dextrose 278 mOsmol/L. [[K1 s. 319–320]]</li>
    <li>Osmoreceptor (OVLT, subfornical) → hypothalamus → thirst + ADH; V2 → cAMP → aquaporin 2. DI: dilute urine + hypernatraemia; SIADH: hyponatraemia + concentrated urine. [[K1 s. 320–323]]</li>
    <li>Countercurrent multiplier 300 → 1200 mOsmol/L; the vasa recta hairpin preserves it (exit ≈ 320); urea is half of medullary osmolarity, 40% of the filtered load is excreted. [[K1 s. 320–323]]</li>
    <li>Na⁺: PCT 60%, loop 30%, DCT 5%, collecting duct 1–2%; targets: CA inhibitor PCT, loop diuretic thick ascending limb, thiazide early DCT, K⁺-sparing DCT/collecting duct. [[K1 s. 323–325]]</li>
    <li>Hypovolaemia: noradrenaline, ADH, renin; minimum urine output 500 mL/day, minimum intake 1000 mL/day. Osmolarity is sensed at 2–3%, volume at 7–10%; with a loss of &gt; 7% volume takes priority. In hypervolaemia ANP and BNP promote Na⁺ excretion. [[K1 s. 324–326]]</li>
    <li>98% of K⁺ is intracellular; insulin and β₂ move it in, α and acidosis move it out; regulation is by distal secretion. Hyperkalaemia &gt; 6: Ca²⁺, insulin/dextrose, salbutamol, bicarbonate, then resonium/dialysis. Hypokalaemia &lt; 3: peripheral 10, central 20 mmol/h; correct Mg²⁺. [[K1 s. 326–328]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="69"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/68">← Chapter 68 · Renal filtration and reabsorption</a>
    <a href="#/dersler/fizyoloji/70">Next: Chapter 70 · Acid–base physiology →</a>
  </nav>
</section>`,
};
