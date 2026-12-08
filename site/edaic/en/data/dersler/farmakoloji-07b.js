VERI.sorular = VERI.sorular || {};
VERI.sorular['far07b-1'] = {
  no: 1, kok: 'Consider the following statements about TCI pump targeting modes and propofol models:', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 79–84]]',
  onermeler: [
    { t: 'With plasma targeting, Modified Marsh gives a larger initial bolus than Marsh.', d: false, n: 'With the same plasma target, the initial bolus and the dose–time profile of the two models are identical. [[K3 s. 79]]' },
    { t: 'With effect-site targeting, the initial bolus is followed by a pause in the infusion.', d: true, n: 'The pump waits while the plasma level falls and the effect-site level rises to the target. [[K3 s. 80]]' },
    { t: 'Paedfusor is a propofol model developed for children.', d: true, n: 'Paediatric models are used because drug pharmacokinetics differ between children and adults. [[K3 s. 79]]' },
    { t: 'In the Schnider model, the central compartment volume is proportional to body weight.', d: false, n: 'In the Schnider model, V₁ is fixed at 4.27 L. [[K3 s. 83]]' },
    { t: 'The cumulative dose–time curve is horizontal when the pump pauses.', d: true, n: 'During the pause, the total dose delivered does not change as time passes. [[K3 s. 84]]' },
  ],
};
VERI.sorular['far07b-2'] = {
  no: 2, kok: 'Consider the following statements about target selection, monitoring and safety during TIVA:', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 84–86]]',
  onermeler: [
    { t: 'For the same clinical effect, the propofol target can be lowered while the remifentanil target is raised.', d: true, n: 'Pairs of target concentrations that produce the same effect lie on the same curve of the isobologram. [[K3 s. 84–85]]' },
    { t: 'The plasma level shown by the pump has been measured in the patient\'s blood.', d: false, n: 'The display shows the model\'s prediction, which may differ from the measured level because pharmacokinetics vary between patients. [[K3 s. 85]]' },
    { t: 'In a TIVA pump, the equivalent of the vaporiser’s keyed filling system prevents selection of the wrong drug.', d: false, n: 'The TIVA system described in the book has no such safeguard. [[K3 s. 86]]' },
    { t: 'Anaesthesia with TIVA can be continued independently of ventilation.', d: true, n: 'Intravenous maintenance does not depend on ventilation. [[K3 s. 86]]' },
    { t: 'The decrement time displayed by the pump also accounts for delayed emergence due to concomitant opioids.', d: false, n: 'The time shown is an estimate of how long it will take to reach a lower plasma level, and concomitant opioids can delay emergence. [[K3 s. 85]]' },
  ],
};
VERI.sorular['far07b-3'] = {
  no: 3, kok: 'Consider the following statements about context-sensitive half-time (CSHT):', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 86–88]]',
  onermeler: [
    { t: 'In CSHT, the context is the depth of anaesthesia reached at the end of the infusion.', d: false, n: 'The context is how long the infusion has lasted. [[K3 s. 86]]' },
    { t: 'At steady state, the infusion input rate equals the elimination rate.', d: true, n: 'In this situation there is also no net transfer between compartments, and the longest possible CSHT is seen. [[K3 s. 86]]' },
    { t: 'The elimination clearance of fentanyl is about one fifth of its distribution clearance.', d: true, n: 'Distribution predominates, and the CSHT of fentanyl rises rapidly as the infusion lengthens. [[K3 s. 86]]' },
    { t: 'In the models, the longest possible CSHT of remifentanil is 8 minutes.', d: true, n: 'Because elimination predominates, the CSHT of remifentanil changes very little. [[K3 s. 87]]' },
    { t: 'When propofol is used alone, the time to emergence can be much longer than the first CSHT.', d: true, n: 'In long, stimulating surgery, the level needed for emergence can be much lower than half of the final plasma level. [[K3 s. 88]]' },
  ],
};

const A07B_NAV = [
  ['hedef', 'Pump and target'], ['model', 'Model and weight'], ['idame', 'Induction and maintenance'],
  ['guvenlik', 'Safety'], ['sure', 'After the infusion'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];
SAYFALAR['dersler/farmakoloji/07b'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 1 · Chapter 7 · Lesson 07b',
  baslik: 'Target-controlled infusion and context-sensitive half-time',
  lede: 'The pump calculates the infusion rate needed to reach the chosen target. [[K3 s. 79]] How fast the plasma level falls when the infusion stops depends on the drug and on the duration of the infusion. [[K3 s. 86–87]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A07B_NAV.map(([id, ad]) => `<button type="button" data-scroll="a07b-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a07b-hedef">
  <h2>Which concentration does the pump target?</h2>
  <p>In target-controlled infusion (TCI), a microprocessor-controlled pump changes the infusion rate to reach the chosen concentration in plasma or at the effect site. [[K3 s. 79]]</p>
  <div class="viz"><div class="viz-head"><h3>What does the pump do after the bolus?</h3></div><div data-viz="a07b_hedef"></div><p class="viz-cap"></p><p class="viz-foot">Schematic/qualitative. Follow the concentration at the top and, on the same time axis below, the total dose given by the pump. The target is the same in both modes. [[K3 s. 79–80]]</p></div>
  <p>In the figure, the solid line shows plasma concentration and the dashed line shows effect-site concentration. [[K3 s. 80]] With plasma targeting, the bolus is followed by an infusion that holds the level at the target. [[K3 s. 80]] With effect-site targeting, however, the pump waits after the initial bolus, and the cumulative dose–time curve becomes horizontal. [[K3 s. 84]]</p>
  <div class="cols">
    <div class="card"><h3>Inputs to the pump</h3><p>To calculate the variable rate, the pump uses the three-compartment pharmacokinetic model of the drug, the drug concentration in the syringe and the syringe type. [[K3 s. 79]]</p></div>
    <div class="card"><h3>A model suited to the drug and the patient</h3><p>For propofol TCI in adults, Marsh and Schnider are common. [[K3 s. 79]] In children, different kinetics require paediatric models such as Paedfusor. [[K3 s. 79]] Minto is for remifentanil only. [[K3 s. 79]]</p></div>
  </div>
  <p><b>Which curve overshoots the target?</b> When the effect site is targeted, it is the plasma level that stays above the target after the bolus. [[K3 s. 80–81]] While the pump is paused, the effect-site level keeps rising and the two curves meet exactly at the target. [[K3 s. 80]] Thus no overshoot at the effect site is expected when the pump restarts. [[K3 s. 80]]</p>
  <p>Eleveld's pharmacokinetic–pharmacodynamic algorithm describes the kinetics and effects of propofol across a broad patient population, including neonates, older people and patients with morbid obesity. [[K3 s. 79]] Its complex calculation can reduce the need to change the target during and after induction. [[K3 s. 79]] In every patient, anaesthetics are still titrated to clinical effect. [[K3 s. 79]]</p>
</section>

<section class="wrap blk ders-sec" id="a07b-model">
  <h2>Same target, different bolus</h2>
  <p>To interpret a propofol target, consider the central compartment volume (V₁), the effect-site equilibration rate constant (kₑ₀) and the compartment being targeted together. [[K3 s. 79–83]]</p>
  <div class="viz"><div class="viz-head"><h3>What happens to V₁ when weight changes?</h3></div><div data-viz="a07b_hacim"></div><p class="viz-cap"></p><p class="viz-foot">The lines show the weight–volume relationship, and the bars show the V₁ values at the selected weight. [[K3 s. 82–83]]</p></div>
  <p>Marsh takes V₁ as 0.228 L/kg. [[K3 s. 82]] For the same initial target, a lighter patient receives less and a heavier patient more propofol. [[K3 s. 82]] This calculation, which is appropriate for patients with normal body proportions, overestimates V₁ when body fat is disproportionately increased, and typical targets lead to overdose. [[K3 s. 82]]</p>
  <p>For the 70 kg option in the figure, the 15.96 L calculated for Marsh is about four times Schnider's 4.27 L. [[K3 s. 82–83]] At 140 kg, only the Marsh bar lengthens, and the volume becomes 31.92 L. [[K3 s. 82–83]] This comparison shows the volume calculation; to interpret the initial bolus, the targeting mode must also be considered. [[K3 s. 83–84]]</p>
  <h3>Which parameter of the model changes?</h3>
  <div class="tbl-wrap"><table class="tbl a07b-table"><thead><tr><th>Parameter</th><th>Marsh / Modified Marsh</th><th>Schnider</th><th>Source</th></tr></thead><tbody>
    <tr><th>V₁</th><td>With weight</td><td>Fixed, 4.27 L</td><td>[[K3 s. 83]]</td></tr>
    <tr><th>V₂ / V₃</th><td>Both with weight</td><td>V₂ with age, V₃ fixed</td><td>[[K3 s. 83]]</td></tr>
    <tr><th>k₁₂ / k₂₁</th><td>Fixed</td><td>With age</td><td>[[K3 s. 83]]</td></tr>
    <tr><th>k₁₃ / k₃₁</th><td>Fixed</td><td>Fixed</td><td>[[K3 s. 83]]</td></tr>
    <tr><th>kₑ₀ (min⁻¹)</th><td>0.26 / 1.21</td><td>0.456</td><td>[[K3 s. 83]]</td></tr>
    <tr><th>Clearance</th><td>With weight</td><td>With weight and height</td><td>[[K3 s. 83]]</td></tr>
  </tbody></table></div>
  <p>Read the table down each column: in both Marsh models, weight affects three volumes and the clearance. [[K3 s. 83]] In Schnider, age affects the volume of the second compartment and the rate constants into and out of it, whereas V₁ and V₃ are fixed. [[K3 s. 83]]</p>
  <p>The comparison below uses the same numerical target for an average adult. [[K3 s. 79–81]] In clinical practice, the anaesthetist chooses the target according to the patient, the model, the time available for induction and the clinical conditions. [[K3 s. 81]]</p>
  <div class="cols">
    <div class="card"><h3>Marsh and Modified Marsh</h3><p>Marsh was developed mainly for plasma targeting. [[K3 s. 82]] With plasma targeting, when kₑ₀ is 1.2 min⁻¹ instead of 0.26, the model predicts faster equilibration. [[K3 s. 81]] The algorithm does not change the nature of propofol; because the two models give the same dose–time profile, this difference does not shorten induction in the patient. [[K3 s. 79]]</p><p>In Modified Marsh, a kₑ₀ of 1.21 min⁻¹ facilitates effect-site targeting. [[K3 s. 82]] In this mode a somewhat larger initial bolus can speed up induction, but because kₑ₀ is relatively large, the plasma peak only slightly exceeds the target. [[K3 s. 80–81]]</p></div>
    <div class="card"><h3>Schnider and Eleveld</h3><p>Schnider was designed specifically for effect-site targeting. [[K3 s. 82]] The small V₁ and the kₑ₀ of 0.45 min⁻¹ in the illustrated example produce a high peak plasma concentration with an initial dose similar to that given by the Marsh model. [[K3 s. 81]] The high peak does not mean a larger dose is given than in the effect-site mode of Modified Marsh. [[K3 s. 80–81]]</p><p>In the Eleveld example, kₑ₀ is 0.146 min⁻¹, so a large initial dose is needed. [[K3 s. 81]] The V₁ of 6.28 L only partly offsets the high plasma peak. [[K3 s. 81]]</p></div>
  </div>
  <p><b>Peak or dose?</b> When comparing with the same numerical target, the concentration–time curve shows the level reached in plasma, whereas the dose–time curve shows the amount the pump has delivered up to that moment. [[K3 s. 80–84]] The steep dose curve at the start corresponds to the rapid infusion, and the flat segment that follows corresponds to the wait in effect-site targeting. [[K3 s. 84]]</p>
  <h3>How does the volume difference translate into the dose given?</h3>
  <ul>
    <li><b>Targeting mode.</b> If only V₁ determined the bolus in Schnider, the bolus for the same target would stay the same at different weights and would be much smaller than with Marsh. [[K3 s. 83]] Entering a typical effect-site target in Schnider's plasma mode gives too little drug for reliable induction. [[K3 s. 83]]</li>
    <li><b>Initial phase and maintenance.</b> The effect-site-targeted Schnider bolus approaches the dose of plasma-targeted Marsh in its rapid initial phase (default rate 1200 mL/h). [[K3 s. 83–84]] In a typical 70 kg patient, maintenance rates for the same target are also similar. [[K3 s. 84]]</li>
    <li><b>As weight increases.</b> The initial dose increases in both algorithms, more so in Marsh. [[K3 s. 83–84]] The maintenance rate increases more with weight in the Marsh model, so the cumulative doses diverge over time. [[K3 s. 83–84]]</li>
    <li><b>In practice.</b> To compensate for this difference, a value smaller than the actual weight is often entered. [[K3 s. 84]] Weight scalars or a fraction of the excess weight have been proposed to determine a suitable value, and in this case monitoring the depth of anaesthesia is particularly useful. [[K3 s. 84]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a07b-idame">
  <h2>Choosing the target from induction to maintenance</h2>
  <p>In total intravenous anaesthesia (TIVA), the high target that provides the induction bolus is followed by a lower target that provides maintenance. [[K3 s. 84]]</p>
  <div class="viz"><div class="viz-head"><h3>Pairs of target concentrations that produce the same effect</h3></div><div data-viz="a07b_sinerji"></div><p class="viz-cap"></p><p class="viz-foot">Schematic/qualitative isobologram. Points on the curve represent the same clinical effect. [[K3 s. 84–85]]</p></div>
  <p>When reading the isobologram, follow the targets of the two separate drugs on the axes and, on the curve, the effect that these targets produce together. [[K3 s. 84–85]] Moving the point towards the remifentanil-dominant end reduces the propofol requirement, and the strongest synergy lies in the inward-bending region. [[K3 s. 84–85]]</p>
  <p>In volatile anaesthesia too, a high concentration is generally chosen for induction, and sometimes the concentration is increased gradually to accustom the patient to the smell. [[K3 s. 84]] Maintenance at about 1 MAC then follows. [[K3 s. 84]] For decades, the great majority of inductions have been performed with intravenous drugs alone. [[K3 s. 84]]</p>
  <ul>
    <li><b>Induction.</b> The model, the accompanying drugs, the patient and the clinical situation determine the initial target. [[K3 s. 84]] As in administration without a pump, a large initial dose speeds up induction but increases the risk of cardiovascular instability, and the opposite is expected with a small dose. [[K3 s. 84]]</li>
    <li><b>Combined maintenance.</b> Typical targets in the book are <b>2.5–4 mcg/mL</b> for propofol and <b>3–6 ng/mL</b> for remifentanil. [[K3 s. 84]] Raising the target of one agent and lowering the other can give the same effect, but a high target increases the risk of side effects and reduces synergy. [[K3 s. 84]]</li>
    <li><b>Choosing the balance.</b> In most cases, a pair close to the most concave part of the isobologram can minimise drug consumption. [[K3 s. 85]] The choice depends on whether the greater need is for analgesia or hypnosis. [[K3 s. 85]] In long operations, it may be preferable to keep the remifentanil target higher and the propofol target low because remifentanil has a short half-time that varies little. [[K3 s. 84–85]]</li>
  </ul>
  <p>Because of kinetic differences between patients, the actual blood level can deviate from the target. [[K3 s. 85]] Studies suggest that the plasma level on the display generally is within 25% of the actual concentration. [[K3 s. 85]] The target may not suit every stage of surgery, so the infusion is changed according to clinical effect, like adjusting the vaporiser setting. [[K3 s. 85]]</p>
</section>

<section class="wrap blk ders-sec" id="a07b-guvenlik">
  <h2>How do you know the drug is reaching the patient?</h2>
  <p>In TIVA, the pump display cannot confirm that enough drug is reaching the patient. [[K3 s. 86]]</p>
  <div class="viz"><div class="viz-head"><h3>If drug delivery is interrupted</h3></div><div data-viz="a07b_iletim"></div><p class="viz-cap"></p><p class="viz-foot">Schematic/qualitative. Compare how an interruption of delivery can be noticed with the two routes of administration. [[K3 s. 86]]</p></div>
  <p>In volatile anaesthesia, if the breathing circuit fails, analysis of the exhaled gas can reveal that the agent is not being delivered. [[K3 s. 86]] When the propofol line is disconnected, there is no similar measurement: the level shown by the model gives no assurance that the drug has reached the patient through the intravenous line. [[K3 s. 85–86]]</p>
  <div class="cols"><div class="card"><h3>Setup and programming</h3><p>The main difficulties are obtaining a TCI pump, a suitable administration set and a depth monitor, and standardising the setup. [[K3 s. 84]] TIVA requires additional equipment checks compared with inhalational anaesthesia. [[K3 s. 86]] There is no TIVA equivalent of the keyed system on the vaporiser that ensures filling with the correct agent. [[K3 s. 86]] The pump can be programmed with the wrong drug, or with the wrong concentration of the right drug. [[K3 s. 86]]</p></div>
  <div class="card"><h3>Monitoring and continuity</h3><p>When TIVA is given with a muscle relaxant, use of an anaesthetic depth monitor has been recommended. [[K3 s. 86]] Using the same agent for induction and maintenance avoids the gap that arises when the effect of the first agent has worn off and that of the second has not yet begun. [[K3 s. 86]] This advantage is shared by propofol and volatile agents, and in addition TIVA can be continued independently of ventilation. [[K3 s. 86]]</p></div></div>
</section>

<section class="wrap blk ders-sec" id="a07b-sure">
  <h2>First half-time and emergence after the infusion stops</h2>
  <p>When an infusion that has maintained a constant plasma level is stopped, the time taken for the level to fall by half is the context-sensitive half-time (CSHT). [[K3 s. 86]]</p>
  <div class="viz"><div class="viz-head"><h3>Two separate times on one decline curve</h3></div><div data-viz="a07b_yarilanma"></div><p class="viz-cap"></p><p class="viz-foot">Schematic/qualitative. The solid curve shows successive half-times, and the dashed curve shows the decline expected if the first half-time stayed constant. [[K3 s. 87–88]]</p></div>
  <p>Here, the context is the duration of the infusion. [[K3 s. 86]] The widely used terminal elimination half-life has limited value for comparing durations of clinical effect. [[K3 s. 86]] The longest CSHT occurs at steady state: there is no net transfer between compartments, and the input rate equals the elimination rate. [[K3 s. 86]]</p>
  <p>In the first two steps of the figure, move along the same decline curve. [[K3 s. 87–88]] The start of the first step is the moment the pump stops, and the start of the second step is the moment the concentration first falls by half. [[K3 s. 86–88]] In each interval the level halves relative to its own starting point, but the times read on the horizontal axis differ. [[K3 s. 87–88]]</p>
  <p>As the ratio of distribution clearance to elimination clearance increases, CSHT generally varies more with infusion duration. [[K3 s. 86]]</p>
  <div class="tbl-wrap"><table class="tbl a07b-table"><thead><tr><th>Drug</th><th>Effect of infusion duration</th><th>Longest possible CSHT in the model</th></tr></thead><tbody>
    <tr><th>Fentanyl</th><td>Redistributes much faster than propofol. [[K3 s. 86]] Because elimination clearance is about one fifth of distribution clearance, CSHT rises rapidly as the infusion lengthens. [[K3 s. 86]]</td><td>300 minutes [[K3 s. 87]]</td></tr>
    <tr><th>Propofol</th><td>Elimination clearance is close to the distribution clearance to the second compartment. [[K3 s. 86]] In the rapid fall of the plasma level, the contribution of elimination is large and that of distribution smaller. [[K3 s. 86]]</td><td>About 25 minutes [[K3 s. 87–88]]</td></tr>
    <tr><th>Remifentanil</th><td>The ratio of distribution to elimination clearance is less than one. [[K3 s. 87]] Elimination always predominates, so CSHT changes very little. [[K3 s. 87]]</td><td>8 minutes [[K3 s. 87]]</td></tr>
  </tbody></table></div>
  <p><b>Why can we not simply count another CSHT?</b> After the initial distribution, slower phases of redistribution and metabolism contribute more to the decline. [[K3 s. 87]] Unlike a constant half-life, the subsequent half-time changes and is probably much longer. [[K3 s. 87]]</p>
  <p><b>What does the decrement time on the pump show?</b> Some pumps estimate the time needed for the plasma level to fall to a lower value at which emergence is expected. [[K3 s. 85]] For propofol, 1.2 µg/mL is often chosen as this value. [[K3 s. 85]] Concomitant hypnotic or analgesic drugs, especially opioids, can delay true emergence. [[K3 s. 85]]</p>
  <p>After a high-rate propofol infusion in long, stimulating surgery, the level needed for emergence can be much lower than half of the final concentration. [[K3 s. 88]] For this reason, even when propofol is used alone, emergence can take much longer than the CSHT, and the pump shows the decrement time. [[K3 s. 88]]</p>
</section>

<section class="wrap blk ders-sec" id="a07b-p1">
  <h2>Part I · Multiple true–false</h2><p>Judge each statement separately and compare your reasoning with the explanation.</p>
  <div class="viz"><div data-viz="mtf" data-q="far07b-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far07b-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far07b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a07b-p2">
  <h2>Part II · SOE 2 (pharmacology)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question</span><p><b>Why does the pump pause during effect-site-targeted induction with propofol? How would you interpret the pump's decrement time and the patient's emergence at the end of a long operation?</b></p></div>
  <h3>Answer outline</h3><ol class="iskelet">
    <li>From the model, the drug concentration and the syringe type, the pump calculates an infusion with a variable rate. [[K3 s. 79]]</li>
    <li>After the bolus, plasma concentration rises above the target while effect-site concentration lags behind. [[K3 s. 80–81]] The pump pauses and switches to maintenance when the two levels meet at the target. [[K3 s. 80]]</li>
    <li>The duration of the infusion is the context of the CSHT, and the CSHT defines only the first half-time. [[K3 s. 86–87]]</li>
    <li>Slower phases determine the subsequent half-time, so by doubling the time we cannot predict the next fall. [[K3 s. 87]]</li>
    <li>The level needed for emergence can be much lower than half of the level at the end of the infusion. [[K3 s. 88]] The pump estimates the fall to the chosen lower level, and concomitant opioids can delay emergence. [[K3 s. 85]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Draw.</b> On a time axis, make the plasma and effect-site curves meet at the target and mark the pump pause. [[K3 s. 80]] On a separate decline curve, show the times taken for the concentration to fall to half its initial value and to the lower emergence level. [[K3 s. 86–88]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> Why does a high peak in Schnider not mean a large bolus? [[K3 s. 80–81]] Why does the effect of infusion duration differ for fentanyl and remifentanil? [[K3 s. 86–87]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a07b-ozet">
  <h2>Summary</h2><ul class="ozet">
    <li>With effect-site targeting, after the initial bolus the pump waits until the two levels meet at the target. [[K3 s. 80]]</li>
    <li>In Marsh, V₁ rises with weight; in Schnider it is fixed. [[K3 s. 82–83]]</li>
    <li>The balance of propofol and remifentanil targets varies with the hypnosis and analgesia requirements. [[K3 s. 84–85]]</li>
    <li>A TIVA pump does not directly monitor the drug reaching the patient. [[K3 s. 86]]</li>
    <li>The first halving, the next halving and emergence occur at distinct time points. [[K3 s. 85–88]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="07b"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/07a">← 07a · Propofol, remifentanil and manual TIVA</a><a href="#/dersler/farmakoloji/08a">Next: 08a · Chemical structures and drug classes →</a></nav>
</section>`,
};
