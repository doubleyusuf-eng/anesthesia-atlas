/* Fizyoloji Bölüm 9 · Karbondioksit taşınması (K1 s. 37–39). Ders sayfası ve soruları.
   Metinler, sorular ve animasyonlar bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz09-1'] = {
  no: 1, kok: 'Regarding the transport of carbon dioxide in the blood:', kagit: 'Paper A · physiology, Chapter 9', kaynak: '[[K1 s. 37–39]]',
  onermeler: [
    { t: 'In both arterial and venous blood, most CO₂ is carried as bicarbonate (HCO₃⁻).', d: true, n: 'True. Bicarbonate accounts for about 90% of arterial CO₂ and about 60% of the additional CO₂ carried by venous blood. [[K1 s. 38–39]]' },
    { t: 'Carbonic anhydrase is abundant in plasma and absent from red cell cytoplasm.', d: false, n: 'False. The opposite is true: CA is abundant in red cell cytoplasm and absent from plasma. This is why the conversion of CO₂ to bicarbonate takes place in the red cell. [[K1 s. 37]]' },
    { t: 'Carbaminohaemoglobin is formed when carbon monoxide binds to haemoglobin.', d: false, n: 'False. The compound formed with carbon monoxide is carboxyhaemoglobin (COHb). Carbaminohaemoglobin is formed by the reaction of CO₂ with an amine group on Hb (Hb–NH₂ + CO₂ → Hb–NHCOOH). [[K1 s. 37]]' },
    { t: 'The solubility coefficient of CO₂ is about 20 times that of O₂.', d: true, n: 'True. This is why the contribution of dissolved CO₂ to total CO₂ transport is much greater than that of dissolved O₂ to O₂ transport. [[K1 s. 37]]' },
    { t: 'Most of the additional CO₂ carried by venous blood is in the form of carbamino compounds.', d: false, n: 'False. The carbamino share of the additional CO₂ is markedly greater than in arterial blood (30% versus 5%), but the largest share is still bicarbonate (60%). The dissolved share is 10%. [[K1 s. 38–39]]' },
  ],
};
VERI.sorular['fiz09-2'] = {
  no: 2, kok: 'Regarding events in the red cell in the tissue capillaries and the chloride shift (Hamburger effect):', kagit: 'Paper A · physiology, Chapter 9', kaynak: '[[K1 s. 37–38]]',
  onermeler: [
    { t: 'The H⁺ formed in the red cell is removed by crossing the membrane into plasma.', d: false, n: 'False. H⁺ cannot cross the red cell membrane; it is buffered by binding to the histidine side chains of Hb. Deoxyhaemoglobin binds H⁺ better than oxyhaemoglobin. [[K1 s. 37]]' },
    { t: 'HCO₃⁻ leaves the red cell through a specific Cl⁻/HCO₃⁻ exchanger, and Cl⁻ enters in exchange.', d: true, n: 'True. HCO₃⁻ moves into plasma down its electrochemical gradient via the membrane exchanger and joins the blood bicarbonate buffer; Cl⁻ enters in exchange. [[K1 s. 37]]' },
    { t: 'The entry of Cl⁻ into the red cell maintains electrical neutrality.', d: true, n: 'True. This is the function of the chloride shift: for each HCO₃⁻ that leaves, one Cl⁻ enters. [[K1 s. 37]]' },
    { t: 'The volume of venous red cells is about 3% greater than that of arterial red cells.', d: true, n: 'True. With the chloride shift, Cl⁻ increases in the red cell; because Cl⁻ is osmotically active, some water enters the cell. [[K1 s. 37–38]]' },
    { t: 'Water enters the red cell after the chloride shift because CO₂ is osmotically active.', d: false, n: 'False. CO₂ is not osmotically active; it is the increased Cl⁻ in the red cell that draws in water. [[K1 s. 37–38]]' },
  ],
};
VERI.sorular['fiz09-3'] = {
  no: 3, kok: 'Regarding the Haldane effect, the CO₂ dissociation curve and apnoea:', kagit: 'Paper A · physiology, Chapter 9', kaynak: '[[K1 s. 38–39]]',
  onermeler: [
    { t: 'Oxyhaemoglobin is a stronger base than deoxyhaemoglobin.', d: false, n: 'False. The stronger base is deoxyhaemoglobin; it accepts H⁺ more readily. This is one of the two causes of the Haldane effect. [[K1 s. 38]]' },
    { t: 'The Haldane effect is that deoxyhaemoglobin is a more effective net carrier of CO₂ than oxyhaemoglobin.', d: true, n: 'True. There are two causes: deoxyhaemoglobin forms carbamino compounds more readily, and, being a stronger base, it accepts H⁺ more readily, allowing more HCO₃⁻ to be formed. [[K1 s. 38]]' },
    { t: 'In the lung, when O₂ binds to Hb, H⁺ is released; H⁺ combines with HCO₃⁻ and CO₂ is liberated via carbonic anhydrase.', d: true, n: 'True. This is the Haldane effect working in reverse. CO₂ is also released directly from carbaminohaemoglobin. [[K1 s. 38]]' },
    { t: 'The CO₂ dissociation curve, like the oxyhaemoglobin dissociation curve, relates partial pressure to haemoglobin saturation.', d: false, n: 'False. The CO₂ dissociation curve relates PCO₂ to the CO₂ content of blood (mL/100 mL blood); the relationship between PO₂ and SaO₂ is the oxyhaemoglobin dissociation curve. [[K1 s. 39]]' },
    { t: 'In a healthy patient during apnoea, PaCO₂ rises by an average of 0.4–0.8 kPa per minute.', d: true, n: 'True. Basal metabolism continues and about 200 mL of CO₂ per minute is still produced. The rise is not perfectly linear (it is faster in the first minute); this range describes the average rate of rise. [[K1 s. 39]]' },
  ],
};

const D09_NAV = [['d09-uretim', 'Production and three forms'], ['d09-eritrosit', 'Inside the red cell'], ['d09-haldane', 'Haldane and Bohr'], ['d09-oran', 'Share of each form'], ['d09-egri', 'CO₂ dissociation curve'], ['d09-apne', 'Clinical: apnoea'], ['d09-p1', 'Part I'], ['d09-p2', 'Part II'], ['d09-ozet', 'Summary']];

SAYFALAR['dersler/fizyoloji/09'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 2 · Respiratory physiology · Chapter 9', baslik: 'Carbon dioxide transport',
  lede: 'CO₂ produced in the tissues is carried to the lungs by the blood: the three forms of transport, carbonic anhydrase and the chloride shift in the red cell, the pairing of the Haldane effect with the Bohr effect, the CO₂ dissociation curve, and how blood gases change in apnoea. [[K1 s. 37–39]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D09_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d09-uretim">
  <h2>CO₂ production, storage and the three forms of transport in blood</h2>
  <p class="intro">CO₂, a by-product of aerobic metabolism in the tissues, is carried by the circulation to the lungs and eliminated there; the body stores far more of it than of O₂ and carries it in the blood in three forms. [[K1 s. 37]]</p>
  <div class="viz">
    <div class="viz-head"><h3>CO₂ budget and the three forms in blood</h3></div>
    <div data-viz="f09_bicim"></div>
    <p class="viz-cap">Above, production rate and body store are compared with O₂; below, the three forms of transport and the bicarbonate reaction. [[K1 s. 37]]</p>
  </div>
  <p class="blk-body">An adult produces about 200 mL/min of CO₂ at rest (at standard temperature and pressure); this is slightly less than basal O₂ consumption (250 mL/min). During vigorous exercise, production can rise to 4000 mL/min. The body contains only 1.5 L of O₂ (Chapter 8), whereas CO₂ is stored in various forms, an estimated 120 L. [[K1 s. 37]]</p>
  <div class="cols cols-3" style="margin:14px 0">
    <div class="card f09-bic" style="--k:var(--c-basic)"><span class="tag basic">1 · Dissolved</span><p>As with O₂, the amount dissolved in plasma is proportional to PCO₂ (Henry's law). Because the solubility coefficient is 20 times that of O₂, the share of dissolved CO₂ in total transport is much greater than that of dissolved O₂. [[K1 s. 37]]</p></div>
    <div class="card f09-bic" style="--k:var(--accent)"><span class="tag gold">2 · Carbamino</span><p>CO₂ reacts with terminal amine groups on Hb and other proteins: Hb–NH₂ + CO₂ → Hb–NHCOOH, i.e. carbaminohaemoglobin (do not confuse with COHb, carbon monoxide bound to Hb). Deoxyhaemoglobin forms this compound more readily. [[K1 s. 37]]</p></div>
    <div class="card f09-bic" style="--k:var(--c-clin)"><span class="tag clin">3 · Bicarbonate</span><p>Carbonic anhydrase (CA) catalyses the combination of CO₂ and water to form H₂CO₃; almost all H₂CO₃ dissociates into H⁺ and HCO₃⁻. CA is abundant in red cell cytoplasm and absent from plasma; the reaction therefore proceeds in the red cell. [[K1 s. 37]]</p></div>
  </div>
  <div class="note plain"><b>Atlas note.</b> The book gives the amine groups in carbamino binding as arginine and lysine side chains; these are protonated at physiological pH, and CO₂ binds mainly to the uncharged α-amino groups at the N-terminus of the globin chains. The book's statement that "the reaction occurs only in the red cell" is also not exact: in plasma it proceeds uncatalysed and very slowly, and because CA accelerates the reaction thousands of times, most bicarbonate is formed in the red cell.</div>
</section>

<section class="wrap blk ders-sec" id="d09-eritrosit">
  <h2>Inside the red cell: chloride shift and buffering of H⁺</h2>
  <p class="intro">The reaction catalysed by CA is reversible. If H⁺ or HCO₃⁻ accumulated in the red cell, net conversion of CO₂ to HCO₃⁻ would stop. Two processes remove these products so that conversion continues. [[K1 s. 37]]</p>
  <div class="viz"><div data-viz="f09_eritrosit"></div></div>
  <p class="blk-body">CO₂ and water diffuse directly across the membrane; H⁺ and HCO₃⁻ cannot cross this way. <b>Chloride shift (Hamburger effect):</b> HCO₃⁻ moves from the red cell into plasma down its electrochemical gradient via a specific Cl⁻/HCO₃⁻ exchanger and joins the blood bicarbonate buffer; Cl⁻ enters in exchange to maintain electrical neutrality. <b>Buffering of H⁺:</b> H⁺, which cannot cross the membrane, binds to the histidine side chains of Hb; intracellular H⁺ stays low and the Bohr shift is facilitated. Deoxyhaemoglobin binds H⁺ better than oxyhaemoglobin. [[K1 s. 37]]</p>
  <p class="blk-body">Net result: every CO₂ molecule converted to bicarbonate leaves one extra Cl⁻ in the red cell; H⁺ is bound to Hb and HCO₃⁻ has passed into the extracellular fluid. CO₂ is not osmotically active but Cl⁻ is; some water enters, and the volume of a venous red cell is 3% greater than that of an arterial one. [[K1 s. 37–38]]</p>
</section>

<section class="wrap blk ders-sec" id="d09-haldane">
  <h2>The Haldane effect and its relationship to the Bohr effect</h2>
  <p class="intro">The Haldane effect is that deoxyhaemoglobin is a more effective net carrier of CO₂ than oxyhaemoglobin; paired with the Bohr effect, it facilitates gas exchange in the tissues and in the lung. [[K1 s. 38]]</p>
  <div class="viz"><div data-viz="f09_dongu"></div></div>
  <p class="blk-body">The Haldane effect has two causes: deoxyhaemoglobin forms carbamino compounds more readily, and as a stronger base it accepts H⁺ more readily, allowing more HCO₃⁻ to be formed. In the Bohr effect, on the other hand, a rise in PCO₂ or a fall in pH shifts P₅₀ to a higher PO₂ (the curve shifts to the right) and the apparent affinity of Hb for O₂ decreases (Chapter 8). The two effects work together for gas exchange and acid–base balance. [[K1 s. 38]]</p>
  <div class="cols" style="margin-top:14px">
    <div class="card clin"><span class="tag clin">In the tissues</span><p>Active tissue produces H⁺ and CO₂; through the Bohr effect, extra O₂ is released to the most active tissues. The newly formed deoxyhaemoglobin binds H⁺ better through the Haldane effect and carries more CO₂; the waste products are taken to the lung. [[K1 s. 38]]</p></div>
    <div class="card basic"><span class="tag basic">In the lung</span><p>PO₂ is high; as O₂ binds, the ability of Hb to bind H⁺ and CO₂ decreases (the reverse of the Haldane effect). The released H⁺ combines with HCO₃⁻ to form H₂CO₃, and CO₂ is liberated by CA; CO₂ is also released directly from carbaminohaemoglobin. As CO₂ passes into the alveolus, the affinity for O₂ rises and O₂ loading is facilitated (the reverse of the Bohr effect). [[K1 s. 38]]</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d09-oran">
  <h2>How much in which form?</h2>
  <p class="intro">In both arterial and venous blood, most CO₂ is carried as HCO₃⁻; dissolved CO₂ has the smallest share. [[K1 s. 38–39]]</p>
  <div class="viz"><div data-viz="f09_oran"></div></div>
  <p class="blk-body">In arterial blood the shares are dissolved 5%, carbamino 5%, bicarbonate 90%. Venous blood contains more CO₂ and more deoxyhaemoglobin. Because deoxyhaemoglobin forms carbamino compounds readily, in the additional CO₂ carried by venous blood the shares are 10%, 30% and 60%: the carbamino share is six times that in arterial blood. [[K1 s. 38–39]]</p>
</section>

<section class="wrap blk ders-sec" id="d09-egri">
  <h2>The CO₂ dissociation curve</h2>
  <p class="intro">The CO₂ dissociation curve relates PCO₂ to the CO₂ content of blood (mL CO₂/100 mL blood); the oxyhaemoglobin dissociation curve relates PO₂ to SaO₂. [[K1 s. 39]]</p>
  <div class="viz"><div data-viz="f09_egri"></div></div>
  <p class="blk-body">The curve is often drawn as two lines, arterial and venous. In arterial blood PCO₂ is 5.3 kPa and content 48 mL/100 mL; the corresponding values in mixed venous blood are 6.1 kPa and 52 mL/100 mL. That deoxygenated blood (upper curve) carries more CO₂ than oxygenated blood (lower curve) at the same PCO₂ is the graphical expression of the Haldane effect. [[K1 s. 39]]</p>
  <p class="blk-body">At physiological PCO₂ the curve is almost linear. As PCO₂ rises the content continues to increase because the dissolved fraction in plasma increases; unlike the flat upper part of the oxyhaemoglobin curve, there is no plateau. [[K1 s. 39]] [[K1 s. 32]]</p>
</section>

<section class="wrap blk ders-sec" id="d09-apne">
  <h2>Clinical importance: blood gas changes in apnoea</h2>
  <p class="intro">In apnoea basal metabolism continues: O₂ falls rapidly and PaCO₂ rises steadily; preoxygenation preserves O₂ but does not prevent CO₂ accumulation. [[K1 s. 39]]</p>
  <div class="viz"><div data-viz="f09_apne"></div></div>
  <p class="blk-body">The circulation and lungs contain about 2.5 L of immediately available CO₂ and 1550 mL of O₂ (Chapter 8). A healthy patient who stops breathing (e.g. at induction of general anaesthesia) consumes 250 mL of O₂ and produces 200 mL of CO₂ per minute. [[K1 s. 39]]</p>
  <div class="cols" style="margin:14px 0">
    <div class="card"><span class="tag crit">Breathing room air</span><p>PaCO₂ rises 0.4–0.8 kPa/min. The rate of fall of PO₂ is complex; it depends on factors such as Hb concentration and total blood volume. Typically, after 2 minutes SaO₂ is 70% (PO₂ 5.0 kPa). [[K1 s. 39]]</p></div>
    <div class="card"><span class="tag ok">After preoxygenation</span><p>If the patient breathes enough O₂ to wash out all the nitrogen in the functional residual capacity (FRC), the O₂ store rises above 3 L: even after 5 minutes of apnoea SaO₂ remains 100%. Because metabolism continues, PaCO₂ approaches 10 kPa at the end of 5 minutes. [[K1 s. 39]]</p></div>
  </div>
  <div class="note plain"><b>Atlas note.</b> In apnoea PaCO₂ does not rise linearly: it rises quickly in the first minute and more slowly afterwards; 0.4–0.8 kPa/min is the average rate. If this range is applied linearly, PaCO₂ starting at 5.3 kPa reaches 7.3–9.3 kPa in 5 minutes; the book's "approaches 10 kPa" corresponds to the upper end of this range.</div>
</section>
<section class="wrap blk ders-sec" id="d09-p1">
  <h2>In Part I</h2>
  <p class="intro">In MTF questions this chapter is mostly tested through numbers and directions: what share each form of transport has, where CA is found, which ion crosses the membrane, where H⁺ binds, why the venous red cell is larger, how to distinguish the Haldane and Bohr effects, what the axes of the CO₂ dissociation curve are, and how fast PaCO₂ rises in apnoea. The questions below were written for this atlas; the explanation of each statement is linked to its page in the book.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz09-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz09-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz09-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d09-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"In what forms is carbon dioxide carried in the blood? Explain the chloride shift and the Haldane effect."</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opener. Preparation time 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Production and stores.</b> Basal CO₂ production 200 mL/min (O₂ consumption 250 mL/min), up to 4000 mL/min during vigorous exercise. Stores: CO₂ about 120 L, O₂ only 1.5 L. [[K1 s. 37]]</li>
    <li><b>Three forms and their shares.</b> Dissolved (Henry's law; solubility 20 times that of O₂), carbamino compounds, bicarbonate. In arterial blood about 5% / 5% / 90%; in the additional CO₂ of venous blood 10% / 30% / 60%. [[K1 s. 37–39]]</li>
    <li><b>Bicarbonate formation in the red cell.</b> CA abundant in the red cell, absent from plasma; CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Two processes keep the reaction going: the chloride shift (Cl⁻/HCO₃⁻ exchanger, electrical neutrality) and binding of H⁺ to Hb histidines. Water entry: the venous red cell is 3% larger. [[K1 s. 37–38]]</li>
    <li><b>The Haldane effect.</b> Deoxyhaemoglobin is the better net carrier of CO₂: it forms carbamino compounds more readily and is a stronger base (binds more H⁺, so more HCO₃⁻ is formed). [[K1 s. 38]]</li>
    <li><b>Relationship to the Bohr effect.</b> Bohr: a rise in PCO₂ or a fall in pH raises P₅₀. In the tissues the two together facilitate O₂ release and CO₂ loading; in the lung, O₂ loading and CO₂ release. [[K1 s. 38]]</li>
    <li><b>The CO₂ dissociation curve.</b> Axes are PCO₂ and CO₂ content; point a 5.3 kPa / 48 mL/100 mL, point v̄ 6.1 kPa / 52 mL/100 mL; almost linear over the physiological range; the upper curve is deoxygenated blood (Haldane). [[K1 s. 39]]</li>
    <li><b>Finish with the clinical link.</b> In apnoea PaCO₂ rises 0.4–0.8 kPa/min; on room air SaO₂ falls to 70% in 2 minutes. Preoxygenation raises the O₂ store above 3 L and keeps SaO₂ at 100% for 5 minutes, but PaCO₂ approaches 10 kPa. [[K1 s. 39]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Here the most useful diagram is a red cell showing the following: entry of CO₂, CA, dissociation of H₂CO₃, binding of H⁺ to Hb, entry of Cl⁻ as HCO₃⁻ leaves, and water. As a second drawing, the CO₂ dissociation curve with two curves and points a and v̄.</div>
    <div class="note plain"><b>Likely follow-up questions.</b> What is the difference between carbaminohaemoglobin and carboxyhaemoglobin? Why is CO₂ converted to bicarbonate largely in the red cell rather than in plasma? Why is the venous red cell larger? How does O₂ binding in the lung facilitate CO₂ elimination? How does the CO₂ dissociation curve differ from the oxyhaemoglobin dissociation curve? How do PaCO₂ and SaO₂ change in apnoea, and what does preoxygenation change and not change? All the answers are above. [[K1 s. 37–39]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d09-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>Basal CO₂ production is 200 mL/min and O₂ consumption 250 mL/min; in exercise CO₂ production can rise to 4000 mL/min. The body stores about 120 L of CO₂ but only 1.5 L of O₂. [[K1 s. 37]]</li>
    <li>Three forms of transport: dissolved (Henry's law, solubility 20 times that of O₂), carbamino compounds (carbaminohaemoglobin, not COHb), bicarbonate. [[K1 s. 37]]</li>
    <li>CA is abundant in the red cell and absent from plasma. The chloride shift (HCO₃⁻ out, Cl⁻ in) and binding of H⁺ to Hb histidines keep the reaction going. [[K1 s. 37]]</li>
    <li>Increased Cl⁻ in the red cell draws in water: the volume of a venous red cell is 3% greater than that of an arterial red cell. [[K1 s. 37–38]]</li>
    <li>Haldane effect: deoxyhaemoglobin is the better carrier of CO₂ (it forms carbamino compounds more readily and is a stronger base). Together with the Bohr effect it facilitates O₂ release and CO₂ loading in the tissues, and the reverse in the lung. [[K1 s. 38]]</li>
    <li>Shares: in arterial blood dissolved 5%, carbamino 5%, bicarbonate 90%; in the additional venous CO₂ 10%, 30%, 60%. [[K1 s. 38–39]]</li>
    <li>The CO₂ dissociation curve relates PCO₂ to CO₂ content: a 5.3 kPa / 48, v̄ 6.1 kPa / 52 mL/100 mL; almost linear over the physiological range, with no plateau. [[K1 s. 39]]</li>
    <li>In apnoea PaCO₂ rises 0.4–0.8 kPa/min; preoxygenation preserves SaO₂ but does not prevent CO₂ accumulation. [[K1 s. 39]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="9"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/08">← Chapter 8 · Oxygen transport</a>
    <a href="#/dersler/fizyoloji/10">Next: Chapter 10 · Alveolar diffusion →</a>
  </nav>
</section>`,
};
