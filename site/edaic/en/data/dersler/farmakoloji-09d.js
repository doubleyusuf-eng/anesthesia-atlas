VERI.sorular = VERI.sorular || {};
VERI.sorular['far09d-1'] = {
  no: 1, kok: 'Evaluate the following statements about minimum alveolar concentration (MAC).',
  kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 119–120]]',
  onermeler: [
    {t: 'The pressure used in the definition of MAC is arterial blood pressure.', d: false, n: 'One atmosphere refers to the ambient pressure in the MAC definition. [[K3 s. 119]]'},
    {t: 'Skin incision is used as the standard surgical stimulus.', d: true, n: 'At one atmosphere, the concentration measured is the steady-state concentration that prevents a response to skin incision in half the subjects. [[K3 s. 119]]'},
    {t: 'Chronic amphetamine intake increases MAC.', d: false, n: 'MAC increases with acute amphetamine intake and decreases with chronic intake. [[K3 s. 120]]'},
    {t: 'Pregnancy decreases MAC.', d: true, n: 'Pregnancy, advancing age and hypotension are among the factors that lower MAC. [[K3 s. 119]]'},
    {t: 'Hyperthyroidism decreases MAC.', d: false, n: 'MAC increases in hyperthyroidism and decreases in hypothyroidism. [[K3 s. 120]]'}
  ]
};
VERI.sorular['far09d-2'] = {
  no: 2, kok: 'Evaluate the following statements about the environmental impact of inhalational agents.', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 120–121]]',
  onermeler: [
    {t: 'The GWP₁₀₀ of CO₂ is taken as 1.', d: true, n: 'The warming potential of gases is expressed relative to CO₂. [[K3 s. 120]]'},
    {t: 'The atmospheric lifetime of desflurane is shorter than that of isoflurane.', d: false, n: 'The atmospheric lifetime is 14 years for desflurane and 3.2 years for isoflurane. [[K3 s. 121]]'},
    {t: 'To find the CO₂ equivalent of a gas, its mass is multiplied by the GWP for the relevant time horizon.', d: true, n: 'The product gives the amount of CO₂ that would cause the same warming over that time horizon. [[K3 s. 121]]'},
    {t: 'Medical use accounts for less than 4% of N₂O emissions.', d: true, n: 'Medical use accounts for a small proportion of emissions. Most come from agriculture. [[K3 s. 121]]'},
    {t: 'Common volatile agents absorb infrared radiation in the 7–10 µm band.', d: true, n: 'The specific absorption profiles of the agents in this band determine their radiative efficiency. [[K3 s. 121]]'}
  ]
};
VERI.sorular['far09d-3'] = {
  no: 3, kok: 'Evaluate the following statements about the kinetics and metabolism of inhalational agents.',
  kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 121–123]]',
  onermeler: [
    {t: 'In the steady state, the partial pressures in the brain and the alveolus are different.', d: false, n: 'In the steady state, the alveolar, arterial blood and brain partial pressures are in equilibrium. [[K3 s. 121]]'},
    {t: 'A large functional residual capacity dilutes the inspired gas more.', d: true, n: 'Greater dilution slows the rise in alveolar partial pressure and slows induction. [[K3 s. 122]]'},
    {t: 'For agents with low blood solubility, the effect of cardiac output on induction is smaller.', d: true, n: 'Changes in cardiac output have a greater effect on the rate of equilibration for agents with higher blood solubility. [[K3 s. 122]]'},
    {t: 'The carbon–fluorine bond is metabolised more readily than the carbon–iodine bond.', d: false, n: 'C–F is metabolised very little, whereas C–I is the most readily metabolised bond in the series. [[K3 s. 123]]'},
    {t: 'The metabolised fraction of desflurane is 0.02%.', d: true, n: '0.02% of desflurane is metabolised and trifluoroacetic acid is formed. [[K3 s. 123]]'}
  ]
};

const A09D_NAV = [['mak','MAC and the ideal agent'], ['cevre','Environmental impact'], ['kinetik','From alveolus to brain'],
  ['metabolizma','Metabolism'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary']];

SAYFALAR['dersler/farmakoloji/09d'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 2 · Chapter 9 · Lesson 09d',
  baslik: 'Inhalational agents: MAC, physical properties and kinetics',
  lede: 'MAC indicates the potency of an agent. [[K3 s. 119]] The speed of onset of effect, in turn, depends on how quickly the partial pressure of the agent rises in the brain. [[K3 s. 121–123]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A09D_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a09d-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a09d-mak">
  <h2>What does MAC measure?</h2>
  <p class="intro">Minimum alveolar concentration (MAC) is the steady-state alveolar concentration that, at one atmosphere of pressure, prevents the response to skin incision in 50% of subjects. [[K3 s. 119]]</p>
  <div class="viz"><div class="viz-head"><h3>In which direction does MAC change?</h3></div><div data-viz="a09d_mak"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. The intersection with the 50% line indicates MAC. Horizontal distance shows only the direction of change. [[K3 s. 119]] [[K3 s. 120]]</p></div>
  <p>Most anaesthetics are given at approximately one atmosphere, and the decisive factor is the partial pressure of the agent. [[K3 s. 119]] At this pressure (about 100 kPa), the percentage concentration of the agent and its partial pressure in kPa are numerically very close. [[K3 s. 119]] When agents are given together, their MAC contributions are additive. [[K3 s. 119]]</p>
  <div class="cols">
    <div class="card"><h3>Factors that increase MAC</h3><ul class="a09d-liste">
      <li>Infancy [[K3 s. 119]]</li><li>Hyperthermia, hyperthyroidism, hypernatraemia [[K3 s. 120]]</li><li>Catecholamines and sympathomimetics [[K3 s. 120]]</li><li>Chronic opioid or alcohol use, acute amphetamine intake [[K3 s. 120]]</li>
    </ul></div>
    <div class="card"><h3>Factors that decrease MAC</h3><ul class="a09d-liste">
      <li>Neonatal period, advancing age, pregnancy, hypotension [[K3 s. 119]]</li><li>Hypothermia, hypothyroidism [[K3 s. 120]]</li><li>α₂-agonists, sedatives, lithium [[K3 s. 120]]</li><li>Acute opioid or alcohol intake, chronic amphetamine use [[K3 s. 120]]</li>
    </ul></div>
  </div>
  <h3>What is expected of an ideal agent?</h3>
  <p>Inhalational agents include nitrous oxide (N₂O) and the volatile liquids isoflurane, sevoflurane, desflurane, halothane and enflurane. [[K3 s. 119]] Despite the useful properties of xenon, the cost of obtaining it from the atmosphere limits its clinical use. [[K3 s. 119]]</p>
  <p>None of the current agents has all of the ideal properties. [[K3 s. 119]] Expectations such as being non-epileptogenic reflect the side effects seen with the agents in use. [[K3 s. 119]]</p>
  <div class="cols"><div class="card"><h3>Physical properties</h3><ul class="a09d-liste">
    <li>Stable to light and heat, inert in contact with metal, rubber and soda lime [[K3 s. 120]]</li>
    <li>Free of preservatives, non-flammable and non-explosive [[K3 s. 120]]</li>
    <li>Pleasant-smelling, inexpensive and without a greenhouse effect [[K3 s. 120]]</li></ul></div>
    <div class="card"><h3>Biochemical properties</h3><ul class="a09d-liste">
    <li>High oil:gas and low blood:gas partition coefficients, low MAC [[K3 s. 120]]</li>
    <li>Not metabolised and showing no toxicity [[K3 s. 120]]</li>
    <li>Affecting only the central nervous system, non-epileptogenic and providing some analgesia [[K3 s. 120]]</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="a09d-cevre">
  <h2>How is environmental impact compared?</h2>
  <p class="intro">Inhalational agents act as greenhouse gases by absorbing infrared radiation that would otherwise leave the lower atmosphere. [[K3 s. 120]]</p>
  <table class="tbl a09d-tablo"><caption>Environmental measures of inhalational agents [[K3 s. 121]]</caption>
  <thead><tr><th scope="col">Agent</th><th scope="col">Atmospheric lifetime (years)</th><th scope="col">RE (W·m⁻²·ppb⁻¹)</th><th scope="col">GWP₁₀₀</th></tr></thead>
  <tbody><tr><th scope="row">Nitrous oxide</th><td>114</td><td>0.00303</td><td>298</td></tr>
  <tr><th scope="row">Isoflurane</th><td>3.2</td><td>0.453</td><td>510</td></tr>
  <tr><th scope="row">Sevoflurane</th><td>1.1</td><td>0.351</td><td>130</td></tr>
  <tr><th scope="row">Desflurane</th><td>14</td><td>0.469</td><td>2540</td></tr></tbody></table>
  <div class="viz"><div class="viz-head"><h3>How does the mass released change the CO₂ equivalent?</h3></div><div data-viz="a09d_cevre"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">The slope of the line is the GWP₁₀₀ of the agent. [[K3 s. 121]]</p></div>
  <p>First compare isoflurane and desflurane in terms of radiative efficiency, then move on to atmospheric lifetime. Although the radiative efficiency of the two agents is similar, desflurane remains in the atmosphere about five times as long and has a much greater GWP₁₀₀. [[K3 s. 121]]</p>
  <p>Although the use of intravenous agents is increasing, inhalational agents are still the most commonly used for the maintenance of general anaesthesia. [[K3 s. 120]] What makes the total effect difficult to calculate is the need to assess the entire life cycle. [[K3 s. 120]] This assessment extends from the extraction of raw materials to production, transport, clinical use and disposal. [[K3 s. 120]]</p>
  <ul class="ozet">
    <li><b>Radiative efficiency (RE).</b> The specific absorption profile of common volatile agents in the 7–10 µm band determines their effect on the energy the atmosphere gains and loses. [[K3 s. 121]]</li>
    <li><b>Global warming potential (GWP).</b> The heat trapped is expressed relative to CO₂, and the GWP₁₀₀ of CO₂ is taken as 1. [[K3 s. 120]] Because the atmospheric lifetimes of agents other than N₂O are relatively short, a 20-year value can be used, but the 100-year value is more common. [[K3 s. 120]] RE weighted by atmospheric lifetime determines GWP₁₀₀. [[K3 s. 121]]</li>
    <li><b>CO₂ equivalent (CO₂e).</b> The amount of CO₂ that would cause the same warming over the same period is the product of the mass of gas released and the GWP for that period. [[K3 s. 121]]</li>
  </ul>
  <div class="cols"><div class="card"><h3>Desflurane</h3>
    <p>Because it has the lowest potency among the volatile agents, larger amounts are needed for anaesthesia. [[K3 s. 121]] Although the masses of the volatile agents released worldwide are roughly similar, about 80% of the total CO₂e of volatile agents is attributable to desflurane. [[K3 s. 121]]</p></div>
    <div class="card"><h3>Nitrous oxide</h3><p>Because of its higher MAC, long atmospheric lifetime and high-volume use in childbirth, N₂O has the greatest CO₂e. [[K3 s. 121]] Less than 4% of N₂O emissions come from medical use, and most are of agricultural origin. [[K3 s. 121]] The contribution of natural sources can be twice that of human sources. [[K3 s. 121]]</p></div></div>
  <h3>Effect on the ozone layer</h3>
  <p>The ozone layer protects against harmful ultraviolet radiation. [[K3 s. 121]] The ozone-depleting power of many man-made compounds depends primarily on their chlorine content. [[K3 s. 121]] Among the volatile agents in the environmental comparison, only isoflurane has this potential, and because of its short atmospheric lifetime its effect is very small. [[K3 s. 121]]</p>
  <p>In the upper stratosphere, N₂O releases an oxygen atom by photolysis, so that O₃ is broken down and O₂ is formed. [[K3 s. 121]] The studies cited in the book suggest that N₂O is the main ozone-depleting substance and may remain so throughout the 21st century. [[K3 s. 121]]</p>
</section>
<section class="wrap blk ders-sec" id="a09d-kinetik">
  <h2>Approach to equilibrium from alveolus to brain</h2>
  <p class="intro">In the steady state, the partial pressures in the alveolus (P<sub>A</sub>), arterial blood (P<sub>a</sub>) and brain (P<sub>B</sub>) are in equilibrium. [[K3 s. 121]]</p>
  <div class="viz"><div class="viz-head"><h3>Which agent approaches alveolar equilibrium first?</h3></div><div data-viz="a09d_kinetik"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. Drawn according to the order in Figure 9.8. F<sub>A</sub>/F<sub>I</sub> is the ratio of the alveolar concentration to the inspired concentration and tends towards 1 as equilibrium is approached. [[K3 s. 122]]</p></div>
  <p>The inspired gas is diluted more in a large FRC and P<sub>A</sub> rises more slowly. [[K3 s. 122]] In a small FRC, the volume available to dilute the same gas is smaller, so anaesthesia begins sooner. [[K3 s. 122]]</p>
  <p>P<sub>A</sub> is an indirect measure of P<sub>B</sub>. [[K3 s. 121]] Because reaching equilibrium can take hours for most agents, the steady state is rarely reached in clinical practice. [[K3 s. 121]]</p>
  <ul class="ozet">
    <li><b>Ventilation.</b> When alveolar ventilation increases, P<sub>A</sub> and then P<sub>B</sub> rise faster and anaesthesia begins sooner. [[K3 s. 122]]</li>
    <li><b>Inspired concentration.</b> A high concentration speeds up the rise in P<sub>A</sub> and induction. [[K3 s. 122]]</li>
    <li><b>Cardiac output.</b> A high output tends to maintain the gradient between the alveolus and pulmonary blood, so P<sub>A</sub> rises slowly. [[K3 s. 122]] With a low output, the approach to equilibrium and induction are faster. [[K3 s. 122]] For modern agents with low blood solubility, the effect of output is much smaller. [[K3 s. 122]]</li>
  </ul>
  <h3>Amount dissolved in blood and partial pressure</h3>
  <p>The blood:gas partition coefficient is the ratio of the amount of anaesthetic in blood to that in gas when equal volumes of blood and gas are in equilibrium at equal pressure at 37 °C. [[K3 s. 122]] When the coefficient is high, the partial pressure remains low even though the blood takes up a large amount of agent. [[K3 s. 123]]</p>
  <p>The effect is determined by the partial pressure the agent produces in blood and then in the brain. [[K3 s. 123]] With a low coefficient, the partial pressure rises quickly, and onset and offset are faster. [[K3 s. 123]] MAC and airway irritation can also change the speed of induction. [[K3 s. 123]]</p>
  <p>In the comparison in the book, the F<sub>A</sub>/F<sub>I</sub> ratio approaches 1 at different rates for N₂O, desflurane, sevoflurane, isoflurane and halothane. [[K3 s. 122]] Among volatile agents, the ratio rises fastest with desflurane, followed by sevoflurane, isoflurane and halothane. [[K3 s. 122]] Two curves are shown for N₂O. [[K3 s. 122]] For the concentration effect and the second gas effect, you can go to the <a href="#/dersler/farmakoloji/09e">nitrous oxide lesson</a>. [[K3 s. 123]]</p>
</section>
<section class="wrap blk ders-sec" id="a09d-metabolizma">
  <h2>Metabolism and the products released</h2>
  <p class="intro">In the liver, the cytochrome P450 enzyme CYP2E1 cleaves the carbon–halogen bond and releases halide ions. [[K3 s. 123]]</p>
  <ul><li>Order from the bond hardest to metabolise to the easiest: C–F, C–Cl, C–Br, C–I. [[K3 s. 123]]</li></ul>
  <div class="viz"><div class="viz-head"><h3>When CYP2E1 cleaves the carbon–halogen bond</h3></div><div data-viz="a09d_bag"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative. Follow the bond fragment in the enzyme pocket and the ion that is released. [[K3 s. 123]]</p></div>
  <p>The F⁻, Cl⁻ and Br⁻ ions that are released can cause liver or kidney damage. [[K3 s. 123]]</p>
  <table class="a09d-tablo"><caption>Metabolised fraction and agent-specific products [[K3 s. 123]]</caption>
  <thead><tr><th scope="col">Agent</th><th scope="col">Fraction (%)</th><th scope="col">Products</th></tr></thead><tbody>
    <tr><th scope="row">Halothane</th><td>20</td><td>Trifluoroacetic acid, Cl⁻, Br⁻ [[K3 s. 123]]</td></tr>
    <tr><th scope="row">Sevoflurane</th><td>3.5</td><td>Inorganic and organic fluorides [[K3 s. 123]]</td></tr>
    <tr><th scope="row">Enflurane</th><td>2</td><td>Inorganic and organic fluorides [[K3 s. 123]]</td></tr>
    <tr><th scope="row">Isoflurane</th><td>0.2</td><td>Trifluoroacetic acid, F⁻ [[K3 s. 123]]</td></tr>
    <tr><th scope="row">Desflurane</th><td>0.02</td><td>Trifluoroacetic acid [[K3 s. 123]]</td></tr>
    <tr><th scope="row">N₂O</th><td>&lt; 0.01</td><td>N₂ [[K3 s. 123]]</td></tr>
  </tbody></table>
  <p>For sevoflurane, the formation of Compound A in the presence of soda lime and heat is also reported, and compounds B, C, D and E are mentioned as well. [[K3 s. 123]]</p>
</section>
<section class="wrap blk ders-sec" id="a09d-p1"><h2>Part I · Multiple true–false</h2><p>Evaluate each statement separately and check your reasoning.</p>
  <div class="viz"><div data-viz="mtf" data-q="far09d-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far09d-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far09d-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a09d-p2"><h2>Part II · SOE 2 · Pharmacology</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>How would you define the potency of an inhalational agent? What determines the rate at which the partial pressures in the alveolus and brain rise during induction?</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>MAC is the steady-state alveolar concentration that, at one atmosphere, prevents a response to skin incision in half the subjects. [[K3 s. 119]] The key measure is partial pressure, and the MAC contributions of agents given together are additive. [[K3 s. 119]]</li>
    <li>When the alveolar, arterial blood and brain partial pressures are in equilibrium, P<sub>A</sub> indirectly indicates P<sub>B</sub>. [[K3 s. 121]]</li>
    <li>Increased alveolar ventilation, a small FRC and a high inspired concentration speed up the rise in P<sub>A</sub>. [[K3 s. 122]]</li>
    <li>A high output maintains the alveolus–blood gradient and slows the rise in P<sub>A</sub>; this effect is smaller for agents with low blood solubility. [[K3 s. 122]]</li>
    <li>Even when a large amount of a highly blood-soluble agent is taken up, the partial pressure may remain low. [[K3 s. 123]] A low blood:gas coefficient favours rapid onset, but MAC and airway irritation can also affect the speed. [[K3 s. 123]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> List the alveolus, arterial blood and brain in order and mark the steady-state pressures. [[K3 s. 121]] Below, draw F<sub>A</sub>/F<sub>I</sub> approaching 1 against time and label the small and large FRC curves. [[K3 s. 122]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> How does MAC change with acute and chronic alcohol intake? [[K3 s. 120]] Why do isoflurane and desflurane have different GWP₁₀₀ values when their RE values are similar? [[K3 s. 121]] Which products are released by the metabolism of halothane? [[K3 s. 123]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a09d-ozet"><h2>Summary</h2><ul class="ozet">
  <li>MAC is defined at one atmosphere, with no response to skin incision in 50% of subjects. [[K3 s. 119]]</li>
  <li>The effects of acute and chronic opioid, alcohol and amphetamine use on MAC are in opposite directions. [[K3 s. 120]]</li>
  <li>The total CO₂ equivalent of an agent is determined by both its GWP and the mass released. [[K3 s. 121]]</li>
  <li>Less dilution in a small FRC and faster equilibration at low cardiac output speed up induction. [[K3 s. 122]]</li>
  <li>A low blood:gas coefficient is associated with rapid onset and offset. [[K3 s. 123]]</li>
  <li>For halogenated agents, the metabolised fraction and the products formed vary with the agent. [[K3 s. 123]]</li>
  </ul><div data-viz="tamam" data-modul="farmakoloji" data-bolum="09d"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/09c">← 09c · Ketamine and etomidate</a><a href="#/dersler/farmakoloji/09e">Next: 09e · Pharmacology of inhalational agents and individual agents →</a></nav>
</section>`
};
