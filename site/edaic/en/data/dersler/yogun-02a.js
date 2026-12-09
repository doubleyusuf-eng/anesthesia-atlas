VERI.sorular = VERI.sorular || {};
VERI.sorular['yb02a-1'] = {
  no: 1, kagit: 'Paper A · Acid–base chemistry', kok: 'Which statements about equilibrium and buffer pairs are true?', kaynak: '[[K7 s. 2204–2208]]',
  onermeler: [
    {t:'Hydrogen ion concentration rises as arterial pH rises.', d:false, n:'pH is the negative base-ten logarithm of the molar H⁺ concentration. [[K7 s. 2204]]'},
    {t:'Lactate is counted on the anion side when the strong ion difference is calculated.', d:true, n:'Subtract the magnitudes of the chloride and lactate charges from the total strong cation charge. [[K7 s. 2207]]'},
    {t:'H⁺ is an independent variable in the Stewart approach.', d:false, n:'The H⁺ concentration depends on SID, PaCO₂ and the total weak acid concentration. [[K7 s. 2207]]'},
    {t:'When the two members of a buffer pair are at equal concentration, pH equals pK.', d:true, n:'When the ratio of conjugate base to acid is one, the logarithmic term is zero. [[K7 s. 2206–2208]]'},
    {t:'The neutral pH of pure water is 7.0 at 37 °C.', d:false, n:'Neutral pH is 7.0 at 25 °C but about 6.8 at 37 °C. [[K7 s. 2205]]'}
  ]
};
VERI.sorular['yb02a-2'] = {
  no: 2, kagit:'Paper B · Intensive care', kok:'Assess buffering and the ventilatory response.', kaynak:'[[K7 s. 2210–2215]]',
  onermeler:[
    {t:'Haemoglobin also buffers the non-volatile acid load.', d:true, n:'The proton-binding groups of haemoglobin are effective against both carbonic and non-carbonic acids. [[K7 s. 2214]]'},
    {t:'The buffering effect of interstitial bicarbonate takes 15–20 min.', d:true, n:'The effect in plasma is immediate, whereas the response in the interstitial fluid is slower. [[K7 s. 2210]]'},
    {t:'In metabolic acidosis, alveolar ventilation falls to compensate.', d:false, n:'Medullary stimulation increases ventilation and PaCO₂ falls. [[K7 s. 2214]]'},
    {t:'Hypoxaemia limits compensatory hypoventilation in metabolic alkalosis.', d:true, n:'Stimulation of oxygen-sensitive chemoreceptors increases ventilation again. [[K7 s. 2215]]'},
    {t:'An acute rise in bicarbonate directly measures the severity of respiratory acidosis.', d:false, n:'The change in bicarbonate produced in the bicarbonate buffer pair by a rise in CO₂ alone is negligibly small. [[K7 s. 2213]]'}
  ]
};
VERI.sorular['yb02a-3'] = {
  no:3, kagit:'Paper B · Intensive care', kok:'Which statements about the renal response and base excess are true?', kaynak:'[[K7 s. 2216–2220]]',
  onermeler:[
    {t:'Most of the filtered bicarbonate is reabsorbed in the distal tubule.', d:false, n:'The proximal tubule reclaims 80–90% of the filtered load. [[K7 s. 2216]]'},
    {t:'In acidaemia the maximal compensatory renal response may take up to five days.', d:true, n:'The effect usually becomes evident after 12–24 h, and the full response may be reached later. [[K7 s. 2216]]'},
    {t:'Glutamine is the main source of ammonia in the proximal tubule mitochondria.', d:true, n:'NH₃ formed by deamination of glutamine can pass into the lumen. [[K7 s. 2218–2219]]'},
    {t:'Distal mineralocorticoid action can increase bicarbonate generation.', d:true, n:'H⁺ secretion accompanying sodium reabsorption can initiate or maintain alkalosis. [[K7 s. 2220]]'},
    {t:'A negative base excess indicates a metabolic acidosis component.', d:true, n:'Base must be added to return to standard conditions. [[K7 s. 2220]]'}
  ]
};

// Bileşenin her görünümü aynı kaynaklı açıklamayı etkileşimli ve düz okumada kullanır.
const YB02A_GORUNUM = {
  iyon: [
    {ad:'Strong ions', yol:['Charge of the strong cations','Subtract the magnitude of the strong anion charge','Strong ion difference (SID)'], metin:'Strong cations such as sodium, potassium, calcium and magnesium dissociate completely or almost completely in water. [[K7 s. 2207]] To obtain the apparent strong ion difference (SIDa), subtract the magnitude of the negative charge carried by strong anions such as chloride and lactate from the total positive charge. [[K7 s. 2207]]'},
    {ad:'CO₂', yol:['Alveolar ventilation','Arterial partial pressure of CO₂','Water dissociation equilibrium'], metin:'While ventilation continues, the arterial partial pressure of carbon dioxide (PaCO₂) is treated as an independent variable. [[K7 s. 2207]] When PaCO₂ changes, the dissociation equilibrium of water also changes and a new H⁺ concentration emerges. [[K7 s. 2205–2207]]'},
    {ad:'Weak acids', yol:['Undissociated HA','Add the conjugate base A⁻','Total weak acid (Aᴛᴏᴛ)'], metin:'Phosphates and proteins are the main contributors to the A⁻ pool. [[K7 s. 2207]] The A⁻ concentration is affected by the equilibrium, but the sum of the dissociated and undissociated forms is independent. [[K7 s. 2207]]'}
  ],
  tani:[
    {ad:'Acidaemia · low HCO₃⁻', yol:['pH < 7,35','PaCO₂ ↓ (primary HCO₃⁻ ↓)','Metabolic acidosis'], metin:'If the primary change leading to acidaemia is loss or consumption of bicarbonate, the process is metabolic acidosis. [[K7 s. 2208–2210]] In a simple disorder, the expected response of the lung is to increase CO₂ elimination. [[K7 s. 2214]]'},
    {ad:'Acidaemia · high CO₂', yol:['pH < 7,35','PaCO₂ ↑ (primary)','Respiratory acidosis'], metin:'If primary CO₂ accumulation leads to acidaemia, the process is respiratory acidosis. [[K7 s. 2208–2210]] In the chronic state, for each 10 mmHg rise in PaCO₂ above 40 mmHg, plasma bicarbonate rises by about 4 mEq/L. [[K7 s. 2202]]'},
    {ad:'Alkalaemia · low CO₂', yol:['pH > 7,45','PaCO₂ ↓ (primary)','Respiratory alkalosis'], metin:'A primary fall in PaCO₂ raises the pH. [[K7 s. 2208–2210]] In chronic respiratory alkalosis, each 10 mmHg fall below 40 mmHg may be accompanied by a 2–5 mEq/L fall in bicarbonate. [[K7 s. 2202–2203]] Because this response is variable, acute and chronic forms cannot always be separated. [[K7 s. 2202–2203]]'},
    {ad:'Alkalaemia · high HCO₃⁻', yol:['pH > 7,45','PaCO₂ ↑ (primary HCO₃⁻ ↑)','Metabolic alkalosis'], metin:'A primary rise in plasma bicarbonate increases the pH. [[K7 s. 2208–2210]] In simple metabolic alkalosis the respiratory centre is suppressed, alveolar ventilation falls and PaCO₂ tends to rise. [[K7 s. 2215]]'}
  ],
  zaman:[
    {ad:'Plasma', yol:['Acid load','Plasma bicarbonate','Immediate'], metin:'Bicarbonate is the main extracellular buffer. In plasma, it reacts with an acid load almost immediately. [[K7 s. 2210]] Within the vascular space, the haemoglobin of the erythrocytes also takes part in this defence. [[K7 s. 2210]]'},
    {ad:'Interstitium', yol:['Acid load','Interstitial bicarbonate','15–20 dakika'], metin:'The same buffer pair is present in the tissue space, but the buffering effect of this compartment takes 15–20 min to appear. [[K7 s. 2210]] The concentration of a buffer in the fluid it occupies determines its effectiveness in that compartment. [[K7 s. 2210]]'},
    {ad:'Cells and bone', yol:['Acid load','Proteins and bone','2–4 saat'], metin:'The contribution of intracellular proteins and bone appears within 2–4 h. [[K7 s. 2210]] Eventually, up to 50–60% of the acid load can be buffered by these two routes. [[K7 s. 2210]]'}
  ],
  yuk:[
    {ad:'Baseline', yol:['PaCO₂ 40 mmHg','HCO₃⁻ 24 mEq/L','H⁺ ≈ 40 nEq/L'], metin:'Start both experiments from the same extracellular fluid. [[K7 s. 2212–2213]] Substituting the baseline values into the practical equation gives 24 × 40 / 24 = 40 nEq/L, and the arterial pH is about 7.40. [[K7 s. 2204]] [[K7 s. 2211–2213]]'},
    {ad:'Add HCl', yol:['3 mEq/L non-volatile acid','HCO₃⁻ 24 → 21 mEq/L','H⁺ 45.7 nEq/L · pH 7.34'], metin:'The H⁺ ions of the added HCl combine with bicarbonate, and the CO₂ formed is removed by the normally functioning lung. [[K7 s. 2212–2213]] While PaCO₂ stays at 40 mmHg, the 3 mEq/L fall in bicarbonate indicates the amount of non-volatile acid added. [[K7 s. 2213]]'},
    {ad:'Accumulate CO₂', yol:['PaCO₂ 40 → 80 mmHg','H⁺ 80 nEq/L · pH 7.10','HCO₃⁻ about 24 mEq/L'], metin:'In the example that considers only the bicarbonate pair, H⁺ and HCO₃⁻ are formed in equal amounts. [[K7 s. 2213]] An increase of 40 nEq/L doubles the H⁺ concentration and lowers the pH to 7.10, while raising bicarbonate only from 24 to 24.000040 mEq/L. [[K7 s. 2213]]'}
  ],
  bobrek:[
    {ad:'Reclaim bicarbonate', yol:['CO₂ + H₂O in the cell','H⁺ to the lumen · HCO₃⁻ to the blood','CO₂ re-forms in the lumen'], metin:'In the tubular cell, with the help of carbonic anhydrase, carbonic acid forms from CO₂ and water and quickly dissociates into H⁺ and HCO₃⁻. [[K7 s. 2216]] While bicarbonate passes into the blood, the proton secreted into the lumen combines with the filtered bicarbonate. [[K7 s. 2216]] The CO₂ re-formed through the action of carbonic anhydrase in the brush border can return to the cell. [[K7 s. 2216]]'},
    {ad:'Bind the proton to phosphate', yol:['HPO₄²⁻ + H⁺ in the lumen','H₂PO₄⁻ is excreted in urine','New HCO₃⁻ passes into the blood'], metin:'Once the bicarbonate in the tubular fluid has been reclaimed, the secreted proton can bind to phosphate. [[K7 s. 2217]] The H₂PO₄⁻ formed is not readily reabsorbed because of its charge and is excreted in urine, while the bicarbonate formed in the cell enters the blood. [[K7 s. 2217]]'},
    {ad:'Trap ammonium in the lumen', yol:['NH₃ from glutamine','NH₃ + H⁺ in the lumen','NH₄⁺ is excreted in urine'], metin:'Once bicarbonate reabsorption is complete and the capacity of phosphate is exhausted, the ammonia/ammonium pair becomes the main urinary buffer. [[K7 s. 2218]] Deamination of glutamine in proximal tubule mitochondria supplies NH₃, and acidaemia markedly increases this production. [[K7 s. 2218]] NH₃ passes passively into the lumen, whereas the NH₄⁺ formed when it binds a proton cannot readily cross the membrane and is therefore removed in urine. [[K7 s. 2219]]'}
  ],
  alkali:[
    {ad:'Bicarbonate load', yol:['High filtered load','Unreabsorbed HCO₃⁻','Base excretion in urine'], metin:'Normally a large amount of bicarbonate is filtered and reabsorbed. [[K7 s. 2219]] The kidney can rapidly excrete much of this load when needed, providing strong protection against metabolic alkalosis. [[K7 s. 2219–2220]]'},
    {ad:'Sodium deficiency', yol:['Extracellular volume falls','Proximal Na⁺ reabsorption ↑','HCO₃⁻ reclamation ↑'], metin:'When volume falls, the proximal tubule reabsorbs more sodium, and chloride accompanies sodium for electrical balance. [[K7 s. 2220]] When urinary chloride falls below 10 mEq/L, less chloride is available to accompany sodium and bicarbonate is reabsorbed. [[K7 s. 2220]]'},
    {ad:'Mineralocorticoid action', yol:['Aldosterone action ↑','Distal Na⁺ uptake · H⁺ secretion','New HCO₃⁻ generation ↑'], metin:'Increased mineralocorticoid activity promotes distal tubular sodium reabsorption in exchange for proton secretion. [[K7 s. 2220]] The generation of new bicarbonate can initiate alkalosis or sustain existing alkalosis. [[K7 s. 2220]]'}
  ],
  baz:[
    {ad:'Negative', yol:['Blood under standard conditions','Base is needed for pH 7.40','Metabolic acidosis component'], metin:'A negative base excess indicates a base deficit. [[K7 s. 2220]] This sign shows that base must be added to bring the blood to standard conditions and that there is a metabolic acidosis component. [[K7 s. 2220]]'},
    {ad:'Positive', yol:['Blood under standard conditions','Acid is needed for pH 7.40','Metabolic alkalosis component'], metin:'If the base excess is positive, acid must be added to bring the sample under standard conditions to the target pH. [[K7 s. 2220]] The result shows that there is a metabolic alkalosis component. [[K7 s. 2220]]'}
  ]
};

(function () {
  const nav = [
    ['ph','pH and H⁺'], ['iyon','Strong ion difference'], ['tani','Classifying the acid–base disorder'],
    ['zaman','Time course of buffering'], ['yuk','Two acid loads'], ['solunum','Respiratory response'],
    ['bobrek','Renal acid excretion'], ['alkali','Persistence of alkalosis'], ['baz','Base excess'],
    ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']
  ];
  function sekil(id, baslik, aciklama, foot) {
    const gorunum = YB02A_GORUNUM[id] || [];
    return `<div class="viz yb02a-sekil"><div class="viz-head"><h3>${baslik}</h3></div>
      <div data-viz="yb02a_${id}">${gorunum.map(g => `<p><b>${g.ad}.</b> ${g.metin}</p>`).join('')}</div>
      <p class="viz-cap" aria-live="polite">${aciklama || ''}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
  }
  SAYFALAR['dersler/yogun/02a'] = {
    grup:'dersler', eyebrow:'Intensive care · Chapter 2 · Lesson 02a', baslik:'Acid–base chemistry, buffers and compensation',
    lede:'When arterial pH falls, how do you find out what changed first? Use the blood gas results to trace the effects of buffering and the organ response.',
    html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id,ad],i)=>`<button type="button" data-scroll="yb02a-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="yb02a-ph"><h2>How much does H⁺ rise when pH falls?</h2>
<p class="intro">In normal arterial blood, an H⁺ concentration of 40 nEq/L corresponds to a pH of about 7.40. [[K7 s. 2204]]</p>
${sekil('ph','Change the pH and read the H⁺ concentration','The H⁺ concentration falls as pH rises. [[K7 s. 2204–2205]]')}
<p>pH is the negative base-ten logarithm of the H⁺ concentration in mol/L. [[K7 s. 2204]] The 6.8–7.8 range on the graph corresponds to roughly 160–16 nEq/L, the range compatible with life. [[K7 s. 2204]] The part of the curve between 7.10 and 7.50 is almost linear. [[K7 s. 2205]]</p>
<p>Water dissociates reversibly into H⁺ and OH⁻ ions. [[K7 s. 2204]] Because the water concentration hardly changes, it is absorbed into the equilibrium constant, and in the relationship K<sub>w</sub> = [H⁺] × [OH⁻] knowing the concentration of either ion lets you calculate the concentration of the other. [[K7 s. 2204]] In pure water at the neutral point the two concentrations are equal. [[K7 s. 2205–2206]]</p>
<div class="note plain"><b>Atlas note.</b> The book gives the 10⁻⁸ and 10⁻⁶ concentrations in its water example in nEq/L. [[K7 s. 2204]] The correct unit is mol/L: with K<sub>w</sub> = 10⁻¹⁴, if [H⁺] = 10⁻⁸ mol/L then [OH⁻] = 10⁻⁶ mol/L. [[K7 s. 2204]]</div>
<details class="card"><summary>How do you convert between pH and H⁺?</summary>
<p>To convert the 40 nEq/L value in arterial blood to mol/L, write 40 × 10⁻⁹ and take its negative logarithm. [[K7 s. 2204]] In the opposite direction, if the pH is known, multiply 10⁻ᵖᴴ mol/L by 10⁹ to move to the nEq/L unit on the vertical axis of the graph. [[K7 s. 2204]]</p>
<table class="yb02a-tablo"><caption>Relationship between pH and H⁺ [[K7 s. 2212]]</caption><thead><tr><th scope="col">Arterial pH</th><th scope="col">H⁺ (nEq/L)</th></tr></thead><tbody>
<tr><td>6.80</td><td>158</td></tr><tr><td>6.90</td><td>126</td></tr><tr><td>7.00</td><td>100</td></tr><tr><td>7.10</td><td>79</td></tr><tr><td>7.20</td><td>63</td></tr><tr><td>7.30</td><td>50</td></tr><tr><td>7.40</td><td>40</td></tr><tr><td>7.50</td><td>32</td></tr><tr><td>7.60</td><td>25</td></tr><tr><td>7.70</td><td>20</td></tr></tbody></table></details>
<p><b>Temperature.</b> The pH of neutral water is 7.0 at 25 °C but about 6.8 at 37 °C. [[K7 s. 2205]] In hypothermia PaCO₂ and PaO₂ fall, the bicarbonate concentration does not change appreciably, and because water dissociates less, H⁺ falls while pH rises. [[K7 s. 2203]]</p>
<p>Most biochemical reactions depend on the physiological H⁺ concentration, and when this concentration is disturbed, many organs may malfunction. [[K7 s. 2203]] In anaesthesia, changes in ventilation and perfusion as well as the infusion of electrolyte-containing fluids can rapidly alter the balance. [[K7 s. 2203]]</p>
</section>

<section class="wrap blk ders-sec" id="yb02a-iyon"><h2>Which variables determine the H⁺ concentration?</h2>
<p class="intro">To predict the H⁺ concentration in a physiological fluid, consider the strong ion difference, PaCO₂ and the total weak acid concentration together. [[K7 s. 2203–2207]]</p>
${sekil('iyon','Examine the three independent variables','','Column heights are schematic; the total charge of the two columns is equal because of electroneutrality. SIG = SIDa − SIDe. [[K7 s. 2207]]')}
<p><b>Charge and mass balance.</b> H⁺ is not counted among the strong ions, because water is not completely dissociated. [[K7 s. 2207]] When one of the independent variables changes, the dissociation of water produces or consumes H⁺, and so electrical neutrality and conservation of mass are maintained. [[K7 s. 2207]] If the charges of the strong ions do not balance each other, other ions that offset the difference must be present in the solution. [[K7 s. 2207]]</p>
<p>Subtracting the effective strong ion difference (SIDe) from the apparent strong ion difference gives the strong ion gap (SIG). [[K7 s. 2207]] This difference represents the anion gap. [[K7 s. 2207]]</p>
<div class="cols">
<div class="card"><h3>Proton exchange</h3><p>In the Brønsted–Lowry definition, an acid donates a proton and a base accepts one. [[K7 s. 2205]] A strong acid releases the proton easily and almost irreversibly, whereas a strong base binds the proton tightly. [[K7 s. 2206]] With weak acids and bases the exchange is reversible, so at the same concentration the effect on H⁺ is smaller. [[K7 s. 2206]]</p></div>
<div class="card"><h3>In aqueous solution</h3><p>In the Arrhenius definition, an acid containing hydrogen generates H⁺ when it interacts with water, and a base generates OH⁻ in water. [[K7 s. 2205–2206]] The book finds this definition more convenient for physiological solutions, in which other cations and anions also affect the dissociation of water. [[K7 s. 2205–2206]]</p></div></div>
<p><b>Conjugate pair.</b> Biological acids and bases are weak: in the equilibrium HA ⇌ H⁺ + A⁻, A⁻ is the conjugate base that can take the proton back up. [[K7 s. 2206–2208]] Similarly, BH⁺, formed when B accepts a proton, is its conjugate acid. [[K7 s. 2208]]</p>
<p>Since the dissociation constant of a weak acid is K = [H⁺][A⁻]/[HA], the Henderson–Hasselbalch relationship takes the form pH = pK + log₁₀([A⁻]/[HA]). [[K7 s. 2206]] If the acid and its conjugate base are present in sufficient amounts, they limit the change in pH by accepting and donating protons. [[K7 s. 2208]] When the concentrations of the two forms are equal, pH = pK and the buffer is in its most effective range. [[K7 s. 2208]]</p>
<details class="card"><summary>How do the two members of a buffer work?</summary><p>When a proton is added to the medium, A⁻ takes up the proton and becomes HA; when a proton-binding base is added, HA can donate a proton. [[K7 s. 2207–2208]] It is therefore not enough to know only the name of the weak acid: an appreciable amount of its conjugate base must also be present in the solution. [[K7 s. 2208]]</p>
<p>The ratio and the total concentration answer different questions. [[K7 s. 2206–2208]] The A⁻/HA ratio is related to the pH of the solution, whereas the sum of A⁻ and HA is the independent weak acid variable in a physiological fluid. [[K7 s. 2206–2207]]</p></details>
<p>You can follow the basic equilibria in the lesson <a href="#/dersler/fizyoloji/70">Acid–base physiology</a>.</p></section>

<section class="wrap blk ders-sec" id="yb02a-tani"><h2>What acid–base state do the blood gas results show, and what process explains it?</h2>
<p class="intro">Arterial pH shows the net result of all processes, whereas the primary variable shows the type of disorder. [[K7 s. 2208–2210]]</p>
${sekil('tani','Match the pH with the primary variable in a simple disorder','','First the pH gives the net state, then the primary variable gives the type of disorder. [[K7 s. 2208–2210]]')}
${sekil('kangazi_res','Measured and calculated values in an arterial blood gas')}
<p>The usual range of arterial pH in adults is 7.35–7.45. [[K7 s. 2209–2210]] A measurement below this range is called <b>acidaemia</b> and one above it <b>alkalaemia</b>. [[K7 s. 2210]] Whether a process is called acidosis or alkalosis depends on which direction it pulls the pH. [[K7 s. 2208]]</p>
<p><b>Simple or mixed?</b> One pathological process produces a simple disorder; two or more primary processes produce a mixed disorder. [[K7 s. 2209]] Call the secondary physiological response compensation: for example, “metabolic acidosis with respiratory compensation”. [[K7 s. 2208]]</p>
<details class="card"><summary>If two variables move in the same direction, which one is primary?</summary>
<p>In a simple disorder both PaCO₂ and bicarbonate may fall. [[K7 s. 2208–2209]] If the pH is low, the fall in bicarbonate explains the acidaemia, and the fall in PaCO₂ limits this change. [[K7 s. 2208–2210]] [[K7 s. 2214]] If the pH is high, the same two arrows mean something different: a primary fall in PaCO₂ explains the alkalaemia, and the fall in bicarbonate is in the direction of compensation. [[K7 s. 2202–2203]] [[K7 s. 2208–2210]]</p>
<p>When the two values rise together, again look at the arterial pH first. [[K7 s. 2208–2210]] A high PaCO₂ in acidaemia and a high bicarbonate in alkalaemia explain the observed direction of the pH. [[K7 s. 2208–2210]]</p></details>
<ul><li>Diarrhoea is one of the common causes of hyperchloraemic metabolic acidosis. [[K7 s. 2202]]</li>
<li>Continuous loss of gastric fluid by vomiting or nasogastric aspiration can lead to marked metabolic alkalosis, extracellular volume loss and hypokalaemia. [[K7 s. 2203]]</li>
<li>When hypokalaemia accompanies alkalaemia, severe atrial and ventricular arrhythmias may be triggered. [[K7 s. 2203]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb02a-zaman"><h2>Which buffer acts first after an acid load?</h2>
<p class="intro">The first defence is chemical buffering, followed, where possible, by the respiratory response and the more slowly developing renal compensation. [[K7 s. 2210]]</p>
${sekil('zaman','Follow the order in which the buffers come into play','','The time axis is logarithmic; the renal response becomes evident at 12–24 h and may reach its maximum level at 5 days. [[K7 s. 2210]] [[K7 s. 2216]]')}
<p>Carbonic acid/bicarbonate (H₂CO₃/HCO₃⁻) buffers the extracellular fluid. Haemoglobin (HbH/Hb⁻) buffers erythrocytes, and proteins (PrH/Pr⁻) probably provide most of the buffering in other cells. [[K7 s. 2210]] In urine, phosphate (H₂PO₄⁻/HPO₄²⁻) and ammonia/ammonium (NH₃/NH₄⁺) become important. [[K7 s. 2210]]</p>
<p>Extracellular H⁺ can be exchanged for intracellular K⁺ or for Na⁺ and Ca²⁺ in bone. [[K7 s. 2210]] An acid load can cause demineralisation of bone and the release of alkaline compounds such as CaCO₃ and CaHPO₄. [[K7 s. 2210]] An alkali load in the form of NaHCO₃, on the other hand, increases carbonate deposition in bone. [[K7 s. 2210]]</p>
<p>Although the renal response develops more slowly than buffering, it is effective: even while the underlying pathological process continues, it can bring the arterial pH closer to normal. [[K7 s. 2210]]</p></section>

<section class="wrap blk ders-sec" id="yb02a-yuk"><h2>Why does bicarbonate respond differently to the two acid loads?</h2>
<p class="intro">Non-volatile acid consumes bicarbonate, whereas with a CO₂ load the buffering provided by the bicarbonate pair alone is very limited. [[K7 s. 2212–2213]]</p>
${sekil('yuk','Compare an HCl load and a CO₂ load from the same baseline','','The dashed line is the baseline. The numbers are from the book’s example; the number of points is schematic. [[K7 s. 2212–2213]]')}
<p>Carbonic anhydrase speeds up the combination of CO₂ with water, and the resulting H₂CO₃ is in equilibrium with H⁺ and HCO₃⁻. [[K7 s. 2211]] If 0.03 × PaCO₂ is used for dissolved CO₂, the relationship can be written as pH = 6.1 + log₁₀([HCO₃⁻]/(0.03 × PaCO₂)). [[K7 s. 2206]] [[K7 s. 2211]]</p>
<p>The pK′ of this pair, 6.1, is far from an arterial pH of 7.40. [[K7 s. 2211]] Even so, bicarbonate is abundant outside the cells, and the two components of the ratio are controlled by different organs: the lungs regulate PaCO₂ and the kidneys regulate plasma bicarbonate. [[K7 s. 2211]]</p>
<div class="card"><h3>Find the bicarbonate from the blood gas</h3><p>The practical relationship is [H⁺] (nEq/L) ≈ 24 × PaCO₂ (mmHg) / [HCO₃⁻] (mEq/L). [[K7 s. 2211–2213]] In the book’s approximate conversion, each 0.01 fall in pH below 7.40 corresponds to a 1.25 nEq/L rise in H⁺, and each 0.01 rise above it corresponds to a 0.8 nEq/L fall. [[K7 s. 2211]]</p>
<p>In the example of pH 7.28 and PaCO₂ 24 mmHg, the difference from 7.40 is 0.12. [[K7 s. 2211–2212]] With this shortcut, [H⁺] ≈ 40 + 12 × 1.25 = 55 nEq/L and [HCO₃⁻] ≈ 24 × 24 / 55 = 10.5 mEq/L. [[K7 s. 2211–2212]]</p></div>
<details class="card"><summary>Compare the shortcut with the logarithmic calculation</summary>
<p>If you directly invert the negative logarithm for pH 7.28, H⁺ comes out at about 52.5 nEq/L. [[K7 s. 2204]] [[K7 s. 2212]] With the same PaCO₂, the practical relationship then gives a bicarbonate of about 11 mEq/L. [[K7 s. 2211–2212]] The difference between the two estimates arises because the first calculation uses a fixed increment for each 0.01 of pH in place of the logarithmic curve. [[K7 s. 2204–2205]] [[K7 s. 2211]]</p></details>
<p><b>Read the experiments in the figure.</b> When HCl is added, the denominator (HCO₃⁻) gets smaller, the numerator (PaCO₂) stays constant, and [H⁺] becomes about 24 × 40 / 21 = 45.7 nEq/L. [[K7 s. 2213]] With a CO₂ load, on the other hand, only a limited fraction of the dissolved gas is hydrated, so the change in bicarbonate concentration does not reflect the severity of the respiratory acidosis. [[K7 s. 2213]]</p>
<div class="note plain"><b>Atlas note.</b> The book gives dissolved CO₂ as 1.2 and 2.2 mEq/L as PaCO₂ rises from 40 to 80 mmHg. [[K7 s. 2213]] With the coefficient of 0.03 that is given, the correct second value is 0.03 × 80 = 2.4 mEq/L. [[K7 s. 2211–2213]]</div>
<p><b>How haemoglobin differs.</b> In the erythrocyte, haemoglobin can be considered to be in equilibrium between the weak acid HHb and its potassium salt KHb. [[K7 s. 2214]] It is rich in histidine, and because the pKa of histidine is 6.8, it provides effective buffering over the pH range 5.7–7.7. [[K7 s. 2214]] As the main non-carbonic buffer in the vascular space, it can bind protons derived from both CO₂ and non-volatile acids: H⁺ + KHb ⇌ HHb + K⁺ and H₂CO₃ + KHb ⇌ HHb + KHCO₃. [[K7 s. 2214]]</p>
<p>In interpreting these two buffers, note the limit of the model: the value of 24.000040 mEq/L was calculated only for the chemical response of the bicarbonate pair to a rise in CO₂. [[K7 s. 2213]] In whole blood haemoglobin also binds protons, and in chronic CO₂ elevation the measured bicarbonate rises markedly with the contribution of the kidneys. [[K7 s. 2202]] [[K7 s. 2214–2216]]</p></section>

<section class="wrap blk ders-sec" id="yb02a-solunum"><h2>Expected PaCO₂ for a metabolic change</h2>
<p class="intro">Metabolic acidosis stimulates ventilation, whereas in metabolic alkalosis the degree of hypoventilation is limited by the hypoxaemia that develops. [[K7 s. 2214–2215]]</p>
${sekil('solunum','Find the expected PaCO₂ range when bicarbonate changes','The baseline is taken as HCO₃⁻ 24 mEq/L and PaCO₂ 40 mmHg. [[K7 s. 2213]]','The solid line is the upper PaCO₂ end of the expected range and the dashed line the lower end; the orange point is the Part II example (HCO₃⁻ 10.5, PaCO₂ 24). [[K7 s. 2212–2215]]')}
<details class="card"><summary>Work out the range in the figure by hand</summary>
<p>Choose a change of 3 mEq/L on the metabolic acidosis branch: bicarbonate falls from 24 to 21 mEq/L. [[K7 s. 2213–2214]] The lower end of the expected fall in PaCO₂ is 3 × 1 = 3 mmHg and the upper end is 3 × 1.5 = 4.5 mmHg. [[K7 s. 2214]] Subtracting these from 40 mmHg gives an expected pressure range of 35.5–37 mmHg. [[K7 s. 2213–2214]]</p>
<p>In the earlier HCl experiment, 40 mmHg was held constant, because only the removal of the CO₂ released by the buffering reaction was being examined there. [[K7 s. 2213]] The additional fall in PaCO₂ here is the contribution of the increase in ventilation produced by medullary stimulation. [[K7 s. 2214]]</p>
<p>Now choose a change of the same size on the alkalosis branch: bicarbonate rises from 24 to 27 mEq/L. [[K7 s. 2213–2215]] Because the expected rise is between 3 × 0.25 and 3 × 1 mmHg, the new PaCO₂ range is 40.75–43 mmHg. [[K7 s. 2213–2215]] That the same change in bicarbonate gives different pressure ranges in the two directions results from the different slopes of the respiratory responses. [[K7 s. 2214–2215]]</p></details>
<p>Chemoreceptors in the brainstem and in the carotid and aortic bodies take part in the alveolar ventilation response, and changes in the pH of the cerebrospinal fluid play a role in this regulation. [[K7 s. 2214]] For each 1 mmHg acute rise in PaCO₂, minute ventilation increases by 1–4 L/min. [[K7 s. 2214]] For the basic circuit, see the lesson <a href="#/dersler/fizyoloji/22">Control of ventilation</a>.</p>
<p>The lungs remove about 15,000–20,000 mEq of CO₂, the daily by-product of carbohydrate and fat metabolism. [[K7 s. 2214]] In a metabolic disorder they use the same CO₂ elimination route to limit the deviation in arterial pH. [[K7 s. 2214]]</p>
<div class="cols"><div class="card"><h3>If bicarbonate falls</h3><p>The fall in arterial pH stimulates the medullary respiratory centres, so the increased alveolar ventilation lowers PaCO₂. [[K7 s. 2214]] For each 1 mEq/L fall in bicarbonate, PaCO₂ is expected to fall 1–1.5 mmHg below 40 mmHg. [[K7 s. 2214]] The response starts quickly, but the predictable steady state may take 12–24 h and the pH does not return fully to normal. [[K7 s. 2214]]</p></div>
<div class="card"><h3>If bicarbonate rises</h3><p>The rise in pH suppresses the respiratory centres, and alveolar hypoventilation raises PaCO₂. [[K7 s. 2215]] For each 1 mEq/L rise in bicarbonate, the expected rise in PaCO₂ is 0.25–1 mmHg. [[K7 s. 2215]] The response is less predictable than in acidosis; because the hypoxaemia that develops stimulates oxygen-sensitive chemoreceptors and limits hypoventilation, PaCO₂ does not usually exceed 55 mmHg. [[K7 s. 2215]]</p></div></div>
</section>

<section class="wrap blk ders-sec" id="yb02a-bobrek"><h2>How does the kidney reclaim filtered base and generate new base?</h2>
<p class="intro">In acidaemia the kidney increases reabsorption of filtered bicarbonate, excretion of titratable acid and ammonia production. [[K7 s. 2202]] [[K7 s. 2216]]</p>
${sekil('bobrek','Identify what accepts the proton in the lumen','','CA: carbonic anhydrase. Lumen, tubular cell and peritubular capillary from left to right. [[K7 s. 2216–2219]]')}
${sekil('nefron_res','Bicarbonate and acid excretion along the nephron')}
<p><b>Timing of the response.</b> These mechanisms are probably activated immediately, but their effects usually become evident within 12–24 h, and reaching the maximal response may take up to five days. [[K7 s. 2216]] The kidney can thus influence pH during both respiratory and metabolic disorders. [[K7 s. 2215]]</p>
<details class="card"><summary>At what step is the bicarbonate entering the blood new?</summary>
<p>In the first step, the acceptor of the proton on the luminal side is the bicarbonate that has already been filtered. [[K7 s. 2216]] For each bicarbonate ion that enters the blood from the cell, one bicarbonate ion is consumed in the lumen, so the filtered base is simply returned to the circulation. [[K7 s. 2216]] When the CO₂ formed on the luminal side returns to the cell, it can replace the CO₂ used at the start of the cycle. [[K7 s. 2216]]</p>
<p>In the phosphate step, on the other hand, the secreted proton remains in the urine as H₂PO₄⁻. [[K7 s. 2217]] Thus, for the bicarbonate entering the blood, no bicarbonate is consumed in the lumen: the same cellular reaction this time adds new base to the circulation. [[K7 s. 2216–2217]]</p></details>
<p><b>Daily load.</b> Sulphuric, phosphoric, uric and incompletely oxidised organic acids arise from the metabolism of dietary and endogenous proteins, nucleoproteins and organic phosphates. [[K7 s. 2215]] Phosphoproteins and phospholipids are sources of organic phosphate, and the normal acid load removed by the kidney is about 1 mEq/kg/day. [[K7 s. 2215]]</p>
<p>Incomplete metabolism of fatty acids forms ketoacids, and that of glucose forms lactic acid. [[K7 s. 2215]] The metabolism of anionic amino acids such as glutamate and aspartate, and also of citrate, acetate and lactate, yields base, but this production is not enough to offset the endogenous acid load. [[K7 s. 2215]]</p>
<ul><li><b>Site of reclamation.</b> The proximal tubule normally reabsorbs 80–90% of the filtered bicarbonate together with sodium, and the distal tubule reabsorbs the remaining 10–20%. [[K7 s. 2216]] You can follow the filtered load in the lesson <a href="#/dersler/fizyoloji/68">Renal filtration and reabsorption</a>.</li>
<li><b>Distal gradient.</b> The distal proton pump is not obligatorily linked to sodium reabsorption and can establish a steep H⁺ gradient between the cell and the lumen. [[K7 s. 2216]] While the plasma pH is 7.40, the urine pH can fall as low as 4.4. [[K7 s. 2216]]</li>
<li><b>Limit of phosphate.</b> Because the pK of the H₂PO₄⁻/HPO₄²⁻ pair is 6.8, it is normally a suitable buffer for urine. [[K7 s. 2217]] As the urine pH approaches 4.4, all the phosphate reaching the distal tubule is in the H₂PO₄⁻ form, and no HPO₄²⁻ is left to bind new protons. [[K7 s. 2217–2218]]</li>
<li><b>Ammonium trapping.</b> When ammonia passes into the lumen and takes up a proton to become ammonium, its charge changes. [[K7 s. 2218–2219]] The difference in permeability between NH₃ and NH₄⁺ ensures that the secreted H⁺ ion is retained in the urine and excreted. [[K7 s. 2219]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb02a-alkali"><h2>How does alkalosis persist when the kidney can excrete base?</h2>
<p class="intro">Because the kidney can excrete bicarbonate rapidly, metabolic alkalosis is usually seen together with sodium deficiency or mineralocorticoid excess. [[K7 s. 2219–2220]]</p>
${sekil('alkali','Compare the conditions in which bicarbonate is excreted and conserved','','The bars on the right show direction, and the scale is schematic; the single number is the urinary Cl⁻ threshold. [[K7 s. 2219–2220]]')}
<p>In sodium deficiency, the extracellular volume falls and the proximal tubule tends to reabsorb more sodium. [[K7 s. 2220]] The H⁺ secretion that increases in exchange for sodium reabsorption also supports bicarbonate generation. [[K7 s. 2220]]</p>
<p>If mineralocorticoid activity is increased, metabolic alkalosis can occur even without sodium and chloride deficiency. [[K7 s. 2220]] The same blood gas pattern can therefore result either from the proximal tubular response to volume loss or from increased aldosterone action in the distal tubule. [[K7 s. 2220]]</p></section>

<section class="wrap blk ders-sec" id="yb02a-baz"><h2>What does the sign of the base excess show?</h2>
<p class="intro">Base excess, by also taking into account the non-carbonic buffers of the blood, summarises the metabolic component of the disorder. [[K7 s. 2220]]</p>
${sekil('baz','In which direction is correction needed under standard conditions?','','The values on the slider are examples; in clinical practice, base excess is determined from a nomogram using the measured haemoglobin concentration. [[K7 s. 2220]]')}
<p>The blood is considered at full oxygen saturation and 37 °C, with PaCO₂ brought to 40 mmHg. [[K7 s. 2220]] Under these conditions, the amount of acid or base needed to return the pH to 7.40 is expressed in mEq/L. [[K7 s. 2220]]</p>
<p><b>Read the two measurements together.</b> Arterial pH shows the total effect of the primary processes and physiological responses in the measured blood sample. [[K7 s. 2209–2210]] When interpreting base excess, because PaCO₂ is held at the standard level, the question is how much acid or base is needed to offset the metabolic component. [[K7 s. 2220]]</p>
<p>Because haemoglobin also contributes to the calculation, the haemoglobin concentration must be measured, and base excess is usually obtained from a nomogram. [[K7 s. 2220]]</p></section>

<section class="wrap blk ders-sec" id="yb02a-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="yb02a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb02a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb02a-3"></div></div></section>

<section class="wrap blk ders-sec" id="yb02a-p2"><h2>Part II · SOE 4 · Intensive care and resuscitation</h2>
<div class="card soe-soru"><h3>Blood gas in resuscitation</h3><p>Interpret the blood gas you are given, with an arterial pH of 7.28 and a PaCO₂ of 24 mmHg. [[K7 s. 2212]] How would you estimate the bicarbonate concentration and assess the direction and magnitude of the ventilatory response?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Because the pH is below 7.35, the net state is acidaemia. [[K7 s. 2209–2210]]</li>
<li>A fall of 0.12 units from 7.40 raises the H⁺ concentration from 40 to about 55 nEq/L by the book’s approximate conversion. [[K7 s. 2211–2212]]</li>
<li>From the calculation 24 × PaCO₂ / [H⁺], the bicarbonate comes out at about 10.5 mEq/L. [[K7 s. 2211–2212]]</li>
<li>The low bicarbonate explains the acidaemia, and the fall in PaCO₂ indicates a respiratory response in the expected direction for metabolic acidosis. [[K7 s. 2208–2210]] [[K7 s. 2214]]</li>
<li>With a fall in bicarbonate from 24 to about 10.5, PaCO₂ is expected to fall from 40 to approximately 19.8–26.5 mmHg. The measured value of 24 mmHg is within this range. [[K7 s. 2212–2214]]</li>
<li>Although the ventilatory response starts quickly, reaching a steady level may take 12–24 h. [[K7 s. 2214]]</li></ol>
<div class="note"><b>Draw/Explain.</b> Link the directions of change of pH, alveolar ventilation and PaCO₂ with arrows when bicarbonate falls. [[K7 s. 2214]] Draw the same diagram for alkalosis and show where hypoxaemia limits the response. [[K7 s. 2215]]</div>
<div class="note plain"><b>Extra questions.</b> How does titratable acid excretion differ from the reclamation of filtered bicarbonate? [[K7 s. 2216–2217]] How is ammonium retained in the lumen? [[K7 s. 2218–2219]] When interpreting base excess, which conditions do you hold constant? [[K7 s. 2220]]</div></section>
<section class="wrap blk ders-sec" id="yb02a-ozet"><h2>Summary</h2><ul class="ozet">
<li>SID, PaCO₂ and the total weak acid concentration together determine the H⁺ concentration. [[K7 s. 2206–2207]]</li>
<li>Arterial pH shows the net state, and the primary change in HCO₃⁻ or PaCO₂ shows the type of disorder. [[K7 s. 2208–2210]]</li>
<li>Bicarbonate is particularly effective against a metabolic acid load, whereas haemoglobin buffers both carbonic and non-volatile acids. [[K7 s. 2212–2214]]</li>
<li>In metabolic acidosis ventilation increases and in alkalosis it decreases, with hypoxaemia limiting this response. [[K7 s. 2214–2215]]</li>
<li>The kidney reclaims the filtered base and excretes net acid with phosphate and ammonium. [[K7 s. 2216–2219]]</li>
<li>A positive base excess indicates a metabolic alkalosis component, and a negative base excess indicates a metabolic acidosis component. [[K7 s. 2220]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="02a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/yogun/01d">← Disorders of calcium, phosphorus and magnesium</a><a href="#/dersler/yogun/02b">Next: Acidaemia: respiratory and metabolic acidosis →</a></nav></section>
`
  };
})();
