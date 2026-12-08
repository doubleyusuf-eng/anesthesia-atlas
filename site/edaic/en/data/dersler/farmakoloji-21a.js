/* Farmakoloji · Bölüm 21 · Ders 21a: Sıvı kompartımanları ve kristalloidler (K3 s. 313–319, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far21a-1'] = {
  no: 1, kok: 'Body fluid compartments and Starling physiology', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 313–315]]',
  onermeler: [
    { t: 'According to the revised Starling model, fluid is reabsorbed directly into the capillary at the venous end.', d: false, n: 'False. According to the revised model (the “no-reabsorption rule”), there is no reabsorption even at the venous end; fluid returns to the circulation via the lymphatics. [[K3 s. 314]]' },
    { t: 'Intracellular fluid has a low sodium concentration (10 mmol/L) and a high potassium concentration (150 mmol/L).', d: true, n: 'True. This composition is maintained by a metabolically active cell membrane. [[K3 s. 313]]' },
    { t: 'In a vasodilated patient under general anaesthesia, fluid movement from V₁ to V₂ is markedly reduced, so the plasma-expanding effect of crystalloids lasts longer.', d: true, n: 'True. At the onset of general or spinal anaesthesia, fluid movement out of the vascular space may temporarily stop completely. [[K3 s. 315]]' },
    { t: 'Albumin given in inflammatory states markedly increases the flow back into the tissues.', d: false, n: 'False. Because of the no-reabsorption rule, giving albumin does not appear to increase the flow back into the tissues. [[K3 s. 314]]' },
    { t: 'Normal daily requirements are 25–30 mL/kg/day for water and 50–100 g/day for glucose.', d: true, n: 'True. The daily requirement for sodium, potassium and chloride is 1 mmol/kg each. [[K3 s. 315]]' },
  ],
};
VERI.sorular['far21a-2'] = {
  no: 2, kok: '0.9% sodium chloride and balanced solutions', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 315–317]] [[K3 s. 319]]',
  onermeler: [
    { t: 'In a 70 kg adult with normal liver function, lactate can be metabolised at up to 100 mmol/h, so up to 4 litres of Ringer’s lactate can be given without lactate accumulation.', d: true, n: 'True. Lactate is metabolised by conversion to CO₂ or by gluconeogenesis. [[K3 s. 317]]' },
    { t: 'Lactate accumulation from balanced solutions causes marked lactic acidaemia in the patient.', d: false, n: 'False. These solutions contain lactate, not lactic acid, so there is no accompanying acidaemia; however, they may confound the use of lactate as a marker of hypoperfusion. [[K3 s. 317]]' },
    { t: 'Acetate is metabolised only within the liver and more slowly than lactate.', d: false, n: 'False. Acetate is metabolised to bicarbonate both inside and outside the liver at rates up to 300 mmol/h (three times the rate for L-lactate). [[K3 s. 317]]' },
    { t: 'Calcium-containing balanced solutions cause clotting when used in the same infusion set as citrated blood components.', d: true, n: 'True. For example, Hartmann’s (Ca²⁺ 2 mmol/L) and Ringer’s lactate (Ca²⁺ 1 mmol/L) contain calcium, whereas Plasma-lyte contains no Ca²⁺. [[K3 s. 316]] [[K3 s. 319]]' },
    { t: 'In healthy volunteers, infusion of 0.9% saline has been shown to cause hyperchloraemic metabolic acidosis and renal vasoconstriction.', d: true, n: 'True. Reduced renal blood flow and GFR, together with abdominal pain, fatigue and difficulty thinking, have also been reported. [[K3 s. 315–316]]' },
  ],
};
VERI.sorular['far21a-3'] = {
  no: 3, kok: 'Glucose solutions, osmolality and tonicity', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 316]] [[K3 s. 318]]',
  onermeler: [
    { t: 'Because of its osmolarity of 308 mOsm/L, 0.9% sodium chloride is considered hypertonic in vivo.', d: false, n: 'False. Because the ions do not dissociate completely, its effective osmolality is 286 mOsm/kg, and it is isotonic in vivo relative to plasma (275–295). [[K3 s. 318]]' },
    { t: 'Although the calculated osmolarity of balanced solutions is within the plasma range, their effective in vivo osmolality is lower and they are hypotonic in vivo.', d: true, n: 'True. The effective osmolality is 256 mOsm/kg for both Hartmann’s and Ringer’s lactate and 271 mOsm/kg for Plasma-lyte. These solutions may cause cerebral oedema in patients with brain injury. [[K3 s. 316]] [[K3 s. 318]]' },
    { t: '0.18% sodium chloride with 4% glucose is recommended as a safe first-line maintenance fluid in infants and children.', d: false, n: 'False. It has been associated with severe hyponatraemia and is not recommended in this group; in paediatrics, 5% glucose is usually combined with 0.45% or 0.9% NaCl. [[K3 s. 318]]' },
    { t: '20% and 50% glucose solutions are extremely irritant to veins and should be given only via a central line.', d: true, n: 'True. Glucose solutions contain glucose to prevent cell lysis when infused into the bloodstream. [[K3 s. 318]]' },
    { t: 'Osmolality is the capacity of a solution to generate an osmotic force across a membrane and is defined only relative to a membrane.', d: false, n: 'False. Osmolality is the number of osmoles per kilogram of solvent, independent of any membrane; effective osmolality defined relative to a membrane is tonicity. [[K3 s. 318]]' },
  ],
};

const A21A_NAV = [
  ['kompartiman', 'Compartments'], ['starling', 'Starling & Kinetics'],
  ['nacl', '0.9% NaCl & Table'], ['dengeli', 'Balanced Solutions'],
  ['glukoz', 'Glucose & Tonicity'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/farmakoloji/21a'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 4 · Chapter 21 · Lesson 21a', baslik: 'Fluid compartments and crystalloids',
  lede: 'Movement between body fluid compartments is explained by the traditional and revised Starling models; intravenous crystalloids are aqueous solutions of ions and small organic molecules. These solutions may be isotonic, hypotonic or hypertonic. [[K3 s. 313–318]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A21A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a21a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a21a-kompartiman">
  <h2>Body fluid compartments and daily requirements</h2>
  <p class="intro">Total body water makes up about 60% of body weight (45 L in a 75 kg man); 66% is intracellular (30 L) and 33% is extracellular (15 L). [[K3 s. 313]]</p>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag basic">Three compartments</span><ul class="ozet" style="margin-top:8px">
      <li><b>Intracellular (30 L).</b> Its composition is maintained by the metabolically active cell membrane; Na⁺ is low (10 mmol/L) and K⁺ is high (150 mmol/L). [[K3 s. 313]]</li>
      <li><b>Interstitial (extravascular, 12 L).</b> The book gives this as 75% of the extracellular volume. Its electrolyte concentrations are similar to those in plasma (Na⁺ 140, K⁺ 4 mmol/L), but it contains less protein, so its oncotic pressure is lower. [[K3 s. 313]]</li>
      <li><b>Intravascular (3 L plasma).</b> The book gives this as 25% of the extracellular volume; with 2 L of cellular components, the total intravascular volume is 5 L. Plasma keeps the erythrocytes in suspension and plays a role in clotting and immunological functions. [[K3 s. 313]]</li>
    </ul></div>
    <div class="card"><span class="tag clin">Normal daily requirements</span><ul class="ozet" style="margin-top:8px">
      <li><b>Water:</b> 25–30 mL/kg/day. [[K3 s. 315]]</li>
      <li><b>Electrolytes:</b> 1 mmol/kg per day each of sodium, potassium and chloride. [[K3 s. 315]]</li>
      <li><b>Glucose:</b> 50–100 g/day. [[K3 s. 315]]</li>
    </ul></div>
  </div>
  <div class="viz"><div class="viz-head"><h3>45 litres of body water in a tissue section</h3></div><div data-viz="a21a_kompartiman"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The section is schematic. The lengths in the strip are proportional to volume. [[K3 s. 313]]</p></div>
  <div class="note plain"><b>Atlas note.</b> For the 15 L of extracellular volume, the book gives 25% (3 L) intravascular and 75% (12 L) interstitial; the arithmetic ratios are 3/15 = 20% and 12/15 = 80%.</div>
</section>

<section class="wrap blk ders-sec" id="a21a-starling">
  <h2>Movement between compartments and volume kinetics</h2>
  <p class="intro">While the traditional Starling equation <i>Jv</i> ∞ [(<i>Pc</i> − <i>Pi</i>) − σ(πc − πi)] predicts venous reabsorption, the revised model proposes that, because of the endothelial glycocalyx, there is no reabsorption even at the venous end (the “no-reabsorption rule”). [[K3 s. 313–314]]</p>
  <div class="viz"><div class="viz-head"><h3>In which direction does fluid move across the capillary?</h3></div><div data-viz="a21a_starling"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The flow directions are schematic. The volume kinetics view is based on Figure 21.1. [[K3 s. 313–315]]</p></div>
  <ul class="ozet">
    <li><b>Traditional Starling forces.</b> <i>Pc</i> is affected by the circulating volume and IV fluid, and <i>Pi</i> by the interstitial volume. The reflection coefficient σ changes in acute inflammation, trauma, surgery or disease, increasing <i>Jv</i> through loss of the barrier; in chronic disease and malnutrition, hypoalbuminaemia lowers πc and leads to tissue oedema (πi is the interstitial oncotic pressure). In the traditional model, fluid is lost at the arteriolar end and reabsorbed at the venous end, and artificial colloids raise πc and so support reabsorption. [[K3 s. 313–314]]</li>
    <li><b>Revised Starling and the glycocalyx.</b> The endoluminal endothelial glycocalyx, composed of proteoglycans, glycoproteins and glycosaminoglycans in capillaries, arterioles and venules, separates the plasma from the almost protein-free subglycocalyx space (the non-circulating plasma volume); the book states that the oncotic pressure here (πsg) is ~70% of that in the capillary lumen. Fluid is never reabsorbed directly into the capillaries and returns via the lymphatics; <i>Jv</i> is proportional to πc − πsg. In healthy euvolaemia this difference is maximal, and <i>Jv</i> depends entirely on <i>Pc</i>; therefore a colloid or crystalloid infusion raises <i>Pc</i> and pushes fluid out. In other words, the most important determinant of outward flow is not the oncotic effect of the fluid but the patient’s volume status and <i>Pc</i>. [[K3 s. 314]]</li>
    <li><b>Hypovolaemia and inflammation.</b> In hypovolaemia or vasodilatation (especially at induction of anaesthesia), <i>Pc</i> is low; a fluid infusion does not raise <i>Pc</i> above πc − πsg and <i>Jv</i> stays close to zero. In inflammation, plasma albumin decreases and leaks into the tissues; because of the no-reabsorption rule, giving albumin does not appear to increase fluid flow back into the tissues, and the increased porosity in severe inflammation/sepsis/trauma increases <i>Jv</i> out of the vessels at any <i>Pc</i>. [[K3 s. 314]]</li>
    <li><b>Volume kinetics.</b> There are two functional compartments: the plasma volume (V₁) and the expandable interstitial volume (V₂; smaller than the total interstitium because fluids within the skull and long bones cannot expand). Fluid is then eliminated in the urine. Crystalloids are reported to expand the plasma volume by 20%, but in a vasodilated patient under general anaesthesia, V₁→V₂ movement is markedly reduced, so the expanding effect is larger and lasts longer; at the start of general or spinal anaesthesia, outward movement may temporarily stop completely because of the fall in mean arterial pressure. [[K3 s. 314–315]]</li>
  </ul>
  <div class="note plain"><b>Atlas note.</b> The book prints the symbol “∞” in the Starling relationship (the symbol for direct proportionality is “∝”).</div>
</section>

<section class="wrap blk ders-sec" id="a21a-nacl">
  <h2>Crystalloids and 0.9% sodium chloride</h2>
  <p class="intro">IV fluids can be classified as crystalloids and colloids. Crystalloids consist of inorganic ions and small organic molecules dissolved in water; the main solute is glucose, NaCl or both. [[K3 s. 315]]</p>
  <ul class="ozet">
    <li><b>0.9% sodium chloride.</b> It was first used in the late 1800s; 154 mmol/L Na⁺ and 154 mmol/L Cl⁻ provide electrochemical neutrality, but its chloride content is almost 50% higher than that of plasma, so it is hard to call it “normal”. [[K3 s. 315]] In healthy volunteers, infusion of 0.9% saline has been shown to cause hyperchloraemic metabolic acidosis, renal vasoconstriction, reduced renal blood flow and GFR, abdominal pain, fatigue and difficulty thinking. [[K3 s. 315–316]]</li>
  </ul>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Solution</th><th>Na⁺ / Cl⁻ / K⁺ (mmol/L)</th><th>HCO₃⁻ precursor / Ca²⁺ / Mg²⁺ (mmol/L)</th><th>Glucose (mmol/L) · pH</th><th>Osmolarity (mOsm/L) / Tonicity (mOsm/kg)</th></tr></thead>
    <tbody>
      <tr><td><b>Plasma</b></td><td>134–145 / 95–105 / 3.5–5.3</td><td>24–32 / 2.2–2.6 / 0.8–1.2</td><td>3.5–5.5 · 7.35–7.45</td><td>— / 275–295</td></tr>
      <tr><td><b>0.9% NaCl</b></td><td>154 / 154 / 0</td><td>0 / 0 / 0</td><td>0 · 4.5–7.0</td><td>308 / 286</td></tr>
      <tr><td><b>0.18% NaCl + 4% glucose</b></td><td>31 / 31 / 0</td><td>0 / 0 / 0</td><td>222 · 4.5</td><td>284 / 52</td></tr>
      <tr><td><b>0.45% NaCl + 4% glucose</b></td><td>77 / 77 / 0</td><td>0 / 0 / 0</td><td>222 · —</td><td>432 / 134</td></tr>
      <tr><td><b>5% glucose</b></td><td>0 / 0 / 0</td><td>0 / 0 / 0</td><td>278 · 3.5–5.5</td><td>278 / 0</td></tr>
      <tr><td><b>0.9% NaCl (in 5% glucose)</b></td><td>154 / 154 / 0</td><td>0 / 0 / 0</td><td>278 · —</td><td>586 / 286</td></tr>
      <tr><td><b>Hartmann</b></td><td>131 / 111 / 5</td><td>29 (lactate) / 2 / 0</td><td>0 · 5.0–7.0</td><td>278 / 256</td></tr>
      <tr><td><b>Ringer’s lactate</b></td><td>130 / 109 / 4</td><td>28 (lactate) / 1 / 1</td><td>0 · 6.0–7.5</td><td>273 / 256</td></tr>
      <tr><td><b>Plasma-lyte</b></td><td>140 / 98 / 5</td><td>27 (acetate), 23 (gluconate) / 0 / 1.5</td><td>0 · 7.4</td><td>295 / 271</td></tr>
      <tr><td><b>8.4% sodium bicarbonate</b></td><td>1000 / 0 / 0</td><td>1000 / 0 / 0</td><td>0 · —</td><td>2000 / —</td></tr>
    </tbody>
  </table></div>
  <div class="viz"><div class="viz-head"><h3>How much sodium and chloride does one litre of crystalloid carry?</h3></div><div data-viz="a21a_kristalloid"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The amount is the concentration in Table 21.1 multiplied by the solution volume. [[K3 s. 316]]</p></div>
</section>

<section class="wrap blk ders-sec" id="a21a-dengeli">
  <h2>Balanced solutions and bicarbonate precursors</h2>
  <p class="intro">Because bicarbonate salts are difficult to store and have low solubility, balanced solutions that avoid chloride excess use organic anion precursors such as lactate, acetate or gluconate. [[K3 s. 317]]</p>
  <ul class="ozet">
    <li><b>Lactate-containing solutions.</b> Ringer’s lactate (Hartmann’s solution, compound sodium lactate; the exact composition varies slightly between manufacturers) arose in the 1930s when Alexis Hartmann added sodium lactate to Ringer’s solution (1800s; NaCl, KCl and CaCl₂), probably the first balanced crystalloid. In a normal liver, lactate is metabolised at up to 100 mmol/h by conversion to CO₂ or by gluconeogenesis; up to 4 L can be given rapidly to a healthy 70 kg adult without accumulation. Possible disadvantages are the need for a functioning liver and increased O₂ consumption; lactate accumulation may confound the use of lactate as a marker of tissue hypoperfusion, but since it is not lactic acid, no acidaemia accompanies it. [[K3 s. 317]]</li>
    <li><b>Acetate and gluconate.</b> Plasma-lyte™, Normosol™ and Ringer’s acetate are examples of this group (the exact composition varies by manufacturer). Acetate salts are soluble; in health and in experimental shock, they are converted to bicarbonate both inside and outside the liver at up to 300 mmol/h (3 times the rate for L-lactate), producing an alkalinising effect. Australia removed acetate from haemodialysis fluids because its pro-inflammatory and cardiotoxic effects were linked to haemodynamic instability. There is little evidence of these effects at the volumes used perioperatively or in intensive care. Most gluconate appears to be excreted unchanged in urine and may have an osmotic diuretic effect (clinical consequence uncertain). [[K3 s. 317]]</li>
    <li><b>Calcium and clinical outcomes.</b> Calcium-containing balanced solutions cause clotting when given in the same infusion set or line as citrated blood components. [[K3 s. 319]] Except in neurosurgery and neurological injury, it is not known whether balanced solutions offer any benefit in clinical outcomes in the perioperative or ICU setting compared with 0.9% NaCl or with one another, and there is no evidence. [[K3 s. 319]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>Pathways followed by lactate, acetate and gluconate</h3></div><div data-viz="a21a_anyon"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The pathways are schematic. Particle movement does not measure the metabolic rate. [[K3 s. 317]]</p></div>
</section>

<section class="wrap blk ders-sec" id="a21a-glukoz">
  <h2>Glucose solutions, osmolality and tonicity</h2>
  <p class="intro">The calculated osmolarity of solutions differs from their effective in vivo osmolality (tonicity) because glucose is rapidly metabolised and ions do not dissociate completely. [[K3 s. 318]]</p>
  <ul class="ozet">
    <li><b>Glucose-containing solutions.</b> They are traditionally used to provide water in dehydration (when glucose is rapidly metabolised, the water diffuses into total body water); glucose is added to prevent cell lysis when infused into the bloodstream. 5%, 10%, 20% and 50% solutions are available; 20% and 50% are extremely irritant and must be given only via a central line. [[K3 s. 318]]</li>
    <li><b>Crystalloid + glucose.</b> 0.18% NaCl with 4% glucose has been associated with severe hyponatraemia in infants and children and is not recommended in this group; in paediatrics, 5% glucose is usually combined with 0.45% or 0.9% NaCl (rare combinations exist with Ringer’s lactate and Hartmann’s). [[K3 s. 318]]</li>
    <li><b>Osmolality versus tonicity.</b> Osmolarity is the number of osmoles per litre of solution (given in product information), osmolality is the number of osmoles per kilogram of solvent, and it is independent of any membrane; in vivo, the osmotic pressure exerted across a semipermeable membrane is the osmolality. Tonicity is the effective osmolality relative to a membrane (the sum of solutes able to generate an osmotic force across the membrane). A solution with the same osmolality as plasma is likely to remain in the extracellular space, while those with a lower osmolality are likely to spread into the intracellular space as well. Although 0.9% NaCl is 308 mOsm/L, its effective osmolality of 286 mOsm/kg(H₂O) (plasma 275–295) makes it isotonic in vivo (“hypertonic” is incorrect). Balanced solutions, by contrast, are hypotonic in vivo; because a hypotonic infusion can cause cerebral oedema, this matters in brain-injured and neurosurgical patients. [[K3 s. 318]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>From the solution to the cell membrane: in which direction does water move?</h3></div><div data-viz="a21a_tonisite"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The arrows show the direction of water movement. Cell size is schematic. [[K3 s. 316]] [[K3 s. 318]]</p></div>
</section>

<section class="wrap blk ders-sec" id="a21a-p1">
  <h2>Part I · Multiple true–false</h2><p>Judge each statement independently, then compare your reasoning with the explanation.</p>
  <div class="viz"><div data-viz="mtf" data-q="far21a-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far21a-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far21a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a21a-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>You are planning perioperative fluid therapy in a patient with head trauma. Explain revised Starling physiology, the differences between 0.9% sodium chloride and balanced solutions, and why tonicity is critical in neurosurgery.</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>In the revised Starling model (the “no-reabsorption rule”), there is no reabsorption into the capillary even at the venous end; πsg beneath the endothelial glycocalyx replaces πi, and in healthy euvolaemia Jv depends entirely on Pc, with fluid returning via the lymphatics. [[K3 s. 314]]</li>
    <li>When Pc falls with hypovolaemia or anaesthetic induction, fluid efflux (Jv and V₁→V₂ movement) decreases or temporarily stops; in inflammation, by contrast, increased capillary porosity increases Jv. [[K3 s. 314–315]]</li>
    <li>Although 0.9% NaCl (154 mmol/L Na⁺ and Cl⁻) has a calculated osmolarity of 308 mOsm/L, its effective osmolality of 286 mOsm/kg makes it isotonic in vivo; however, it has been shown to cause hyperchloraemic metabolic acidosis, renal vasoconstriction and a fall in GFR. [[K3 s. 315–316]] [[K3 s. 318]]</li>
    <li>Balanced solutions contain lactate (100 mmol/h, requires the liver), acetate (300 mmol/h, inside and outside the liver) or gluconate; however, because their effective osmolality is 256–271 mOsm/kg, they are hypotonic in vivo and may cause cerebral oedema in brain injury. [[K3 s. 316–318]]</li>
    <li>Calcium-containing balanced solutions (Hartmann’s, Ringer’s lactate) cause clotting in the same line as citrated blood; in paediatrics, 0.18% NaCl + 4% glucose is not recommended because of severe hyponatraemia. [[K3 s. 318–319]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> Draw the traditional Starling and revised Starling (glycocalyx, subglycocalyx space πsg and lymphatic return) diagrams, and beneath them the V₁ → V₂ → urine elimination model. [[K3 s. 314–315]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> What are the body fluid compartment volumes and normal daily water/electrolyte requirements in a 75 kg man? Why are 20% and 50% glucose given only centrally? [[K3 s. 313]] [[K3 s. 315]] [[K3 s. 318]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a21a-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>Total body water is ~60% (45 L: 30 L intracellular, 15 L extracellular); the daily water requirement is 25–30 mL/kg and Na⁺/K⁺/Cl⁻ 1 mmol/kg. [[K3 s. 313]] [[K3 s. 315]]</li>
    <li>In the revised Starling model, there is no venous reabsorption because of the endothelial glycocalyx; in euvolaemia Jv depends on Pc, and under general anaesthesia V₁→V₂ movement is reduced. [[K3 s. 314–315]]</li>
    <li>0.9% NaCl (154 mmol/L Cl⁻) is isotonic in vivo (286 mOsm/kg) but may cause hyperchloraemic acidosis and renal vasoconstriction. [[K3 s. 315–316]] [[K3 s. 318]]</li>
    <li>Lactate (100 mmol/h) is metabolised in the liver and acetate (300 mmol/h) both inside and outside the liver; solutions containing Ca²⁺ cause citrated blood to clot. [[K3 s. 317]] [[K3 s. 319]]</li>
    <li>Balanced solutions are hypotonic in vivo (risk of cerebral oedema); 0.18% NaCl + 4% glucose is not recommended in children because of hyponatraemia. [[K3 s. 318]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="21a"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/20">← 20 · Drugs acting on the gut</a><a href="#/dersler/farmakoloji/21b">Next: 21b · Colloids, bicarbonate, minerals and nutrition →</a></nav>
</section>`,
};
