VERI.sorular = VERI.sorular || {};
VERI.sorular['far06b-1'] = {
  no: 1, kok: 'Bolus and infusion in a single compartment', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 59–61]]',
  onermeler: [
    { t: 'The unit of clearance is mg/min.', d: false, n: 'Clearance is the volume cleared of drug per unit time and is expressed in mL/min. [[K3 s. 59]]' },
    { t: 'After one time constant, the post-bolus concentration is about 37% of the initial value.', d: true, n: 'After one time constant (τ), the concentration has fallen from C₀ to C₀/e. [[K3 s. 61]]' },
    { t: 'The slope of the post-bolus ln C–time line is k.', d: false, n: 'Because the concentration is falling, the slope is −k. [[K3 s. 59]]' },
    { t: 'At steady state, the amounts of drug given and eliminated per unit time are equal.', d: true, n: 'At steady state, the infusion rate (Cᵢ × I) equals the elimination rate (Cₛₛ × Cl). [[K3 s. 61]]' },
    { t: 'In the one-compartment model the half-life is longer than one time constant.', d: false, n: 'The half-life is 0.693 times the time constant. [[K3 s. 61]]' },
  ],
};
VERI.sorular['far06b-2'] = {
  no: 2, kok: 'Central bolus in the two-compartment model', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 62–64]]',
  onermeler: [
    { t: 'Peripheral distribution contributes to the initial rapid fall.', d: true, n: 'Initially, transfer from the central to the peripheral compartment is added to elimination. [[K3 s. 62]]' },
    { t: 'k₂₁ is the rate constant of transfer from the periphery to the central compartment.', d: true, n: 'Drug returning from the peripheral compartment contributes +k₂₁X₂ to the rate of change of the amount in the central compartment. [[K3 s. 62–63]]' },
    { t: 'The terminal-phase rate constant β is directly equal to k₁₀.', d: false, n: 'β reflects the combined effect of k₁₀ and the rate constants for transfer in both directions. [[K3 s. 63–64]]' },
    { t: 'The central concentration immediately after the bolus is A + B.', d: true, n: 'At t = 0 both exponential factors equal one. [[K3 s. 63]]' },
    { t: 'The volume of the central compartment necessarily equals the plasma volume.', d: false, n: 'Tissues with drug kinetics similar to those in plasma also contribute to the central volume. [[K3 s. 63–64]]' },
  ],
};
VERI.sorular['far06b-3'] = {
  no: 3, kok: 'Three compartments and the effect site', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 64–65]]',
  onermeler: [
    { t: 'Distribution to the third compartment is faster than to the second.', d: false, n: 'Distribution to the second compartment is faster. [[K3 s. 64]]' },
    { t: 'The volume of distribution at steady state is the sum of the three kinetic volumes.', d: true, n: 'The central volume and the two peripheral volumes together give Vₛₛ. [[K3 s. 64]]' },
    { t: 'Body clearance is the product of the central volume and the elimination rate constant.', d: true, n: 'The drug leaves the system via the central compartment, so Cl = V₁ × k₁₀. [[K3 s. 62–64]]' },
    { t: 'No separate volume of distribution is assigned to the effect compartment.', d: true, n: 'The effect compartment has no volume; it represents the delay in blood–brain equilibration with kₑ₀. [[K3 s. 65]]' },
    { t: 'The equilibration half-life of the effect site is related to kₑ₀.', d: true, n: 'The book uses t½kₑ₀ for the equilibration half-life corresponding to kₑ₀, the rate constant that describes the delay. [[K3 s. 65]]' },
  ],
};

const A06B_NAV = [
  ['bolus', 'One compartment'], ['infuzyon', 'Steady state'], ['gecis', 'Two compartments'],
  ['faz', 'Two exponential phases'], ['hedef', 'Three compartments and effect'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/farmakoloji/06b'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 1 · Chapter 6 · Lesson 06b', baslik: 'Compartmental models',
  lede: 'After a bolus the plasma level can fall rapidly, even though part of the drug has merely moved into the tissues. [[K3 s. 62]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A06B_NAV.map(([id, ad]) => `<button type="button" data-scroll="a06b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a06b-bolus">
  <h2>One compartment · What can a bolus teach?</h2>
  <p class="intro">In the one-compartment model a bolus is distributed instantly and evenly in a single well-mixed volume, and the concentration then falls exponentially with a single rate constant. [[K3 s. 57]]</p>
  <div class="viz a06b-sekiller"><div class="viz-head"><h3>Explore three plots of the same bolus</h3></div><div data-viz="a06b_bolus"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative curves and the initial tangent. [[K3 s. 59–61]]</p></div>
  <p>Investigators fit an equation to the plasma concentrations measured in a group of volunteers or patients given the drug. [[K3 s. 57]] This equation is used to predict plasma levels under other conditions. [[K3 s. 57]] For many drugs level and activity are closely related, so the pharmacodynamic effect can also be predicted. [[K3 s. 57]]</p>
  <p>Compartmental models, physiological models and non-compartmental models are the three approaches used for this purpose. [[K3 s. 57]] A one-compartment model rarely describes the kinetics of drugs used in clinical practice, but it provides the basis for more complex models. [[K3 s. 57]]</p>
  <div class="cols"><div class="card"><h3>Find the volume from the intercept</h3>
  <p>For bolus dose X (mg), initial level C₀ (mg/mL) and volume of distribution Vd, <b>C₀ = X/Vd</b>. [[K3 s. 59]]</p>
  <p>Taking the natural logarithm turns C = C₀e<sup>−kt</sup> into ln C = ln C₀ − kt. [[K3 s. 57–59]] The value where the line cuts the vertical axis is ln C₀; from this C₀ and then Vd = X/C₀ are found. [[K3 s. 59]]</p></div>
  <div class="card"><h3>Read the time course of the decline</h3>
  <p>The magnitude of the slope, k, is the fraction of the volume cleared of drug per unit time. [[K3 s. 59]] Its reciprocal is the time constant (τ = 1/k), which can be used instead of half-life when discussing models. [[K3 s. 59–61]]</p>
  <p>If the initial rate continued, the concentration would reach zero at the end of τ. [[K3 s. 61]] On the exponential curve, C falls to C/e (about 37% of its starting value) over the same interval. It reaches half its starting value sooner (t½ = 0.693τ). [[K3 s. 61]]</p></div></div>
  <h3>Volume, amount and rate</h3>
  <p>After a bolus, read the question "how much drug is left?" separately from "how much drug is leaving each minute?" [[K3 s. 59–60]] The answer to the first is the height of the amount curve; the answer to the second is the magnitude of the slope of the tangent drawn to the curve at that moment. [[K3 s. 59–60]]</p>
  <ul><li><b>Clearance (Cl, mL/min).</b> The volume cleared of drug per unit time is <b>k × Vd = Vd/τ</b>. [[K3 s. 59]] Because k and Vd are constant in the model, Cl is also constant. [[K3 s. 59]] If two drugs with very different volumes and time constants have equal Vd/τ ratios, their clearances are the same. [[K3 s. 59]]</li>
  <li><b>Amount remaining (Xₜ, mg).</b> After a bolus, Xₜ = Xe<sup>−kt</sup>, so like the concentration it approaches zero exponentially. [[K3 s. 59]]</li>
  <li><b>Rate of change of amount (mg/min).</b> The tangent slope of the amount curve is dXₜ/dt = −kXₜ. [[K3 s. 59]] Substituting Cl/Vd for k and C for Xₜ/Vd gives dXₜ/dt = −Cl × C. [[K3 s. 60]] The minus sign shows that the amount is falling, and the rate of removal is Cl × C; this elimination rate differs from the rate constant k. [[K3 s. 60]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a06b-infuzyon">
  <h2>Steady state · When does input equal output?</h2>
  <p class="intro">Repeating a bolus while the previous dose is still in the plasma gives a saw-tooth pattern, whereas a constant-rate infusion raises the concentration along a smooth curve. [[K3 s. 60]]</p>
  <div class="viz a06b-sekiller"><div class="viz-head"><h3>Change the bolus interval at the same mean input</h3></div><div data-viz="a06b_infuzyon"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative plasma levels. [[K3 s. 60–61]]</p></div>
  <p>With intermittent administration, each new dose is added on top of what remains of the previous dose. [[K3 s. 60]] Clearance plays a role in how fast the target plasma level is reached. [[K3 s. 60]] In a constant infusion, the rise, which contains a negative exponential term, approaches the steady-state level (Cₛₛ). [[K3 s. 60–61]]</p>
  <ul><li><b>Calculate the input.</b> The concentration in the syringe Cᵢ multiplied by the volumetric infusion rate I is the amount of drug given per unit time. [[K3 s. 61]]</li>
  <li><b>Calculate the output.</b> The elimination rate at steady state is Cₛₛ × Cl. [[K3 s. 61]]</li>
  <li><b>Set up the balance.</b> When input and output are equal, Cᵢ × I = Cₛₛ × Cl. [[K3 s. 61]] The level reached in a constant infusion is therefore found from <b>Cₛₛ = (Cᵢ × I)/Cl</b>. [[K3 s. 61]]</li></ul>
  <p>Where the curve flattens, the syringe continues to deliver drug. [[K3 s. 60–61]] What keeps the plasma level constant is the elimination of the same amount of drug in the same time. [[K3 s. 61]] So when calculating the steady-state level, put the syringe concentration on the input side and the plasma concentration on the output side. [[K3 s. 61]]</p>
</section>
<section class="wrap blk ders-sec" id="a06b-gecis">
  <h2>Two compartments · Where does the drug leaving plasma go?</h2>
  <p class="intro">After a bolus given into the central compartment, part of the drug leaves the body while part is distributed to a peripheral volume from which it may return. [[K3 s. 62]]</p>
  <div class="viz a06b-sekiller"><div class="viz-head"><h3>Three routes that change the central amount</h3></div><div data-viz="a06b_gecis"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative transfer directions and amount balance. [[K3 s. 62–63]]</p></div>
  <p>Compartments group tissues that differ in blood flow and drug uptake according to their shared pharmacokinetic behaviour. [[K3 s. 62]] "Vessel-rich" and "vessel-poor" are the names used for these groups. [[K3 s. 62]] In theory any number of compartments can be built, but more than three cannot be distinguished experimentally. [[K3 s. 62]]</p>
  <div class="cols"><div class="card"><h3>What do the volumes represent?</h3>
  <p>The total volume of distribution is the sum of central V₁ and peripheral V₂. [[K3 s. 62]] These are not volumes drawn with anatomical boundaries. [[K3 s. 63–64]] V₁ often exceeds plasma volume because it includes tissues with drug kinetics similar to those in plasma. [[K3 s. 64]]</p></div>
  <div class="card"><h3>Why does transfer change?</h3>
  <p>The rate of exponential transfer is determined by the concentration difference and the rate constant for the direction concerned. [[K3 s. 62]] Volumes and transfer rates can differ greatly between drugs, because the physicochemical properties of the drug and the site and rate of metabolism vary. [[K3 s. 62]]</p></div></div>
  <p>At time t after a dose of X mg into the central compartment, let X₁ and X₂ denote the amounts of drug in the central and peripheral compartments, respectively. [[K3 s. 63]] Each flow is the product of the amount in the compartment it leaves and the rate constant of that pathway. [[K3 s. 63]]</p>
  <p class="note"><b>Balance of the central amount</b><br>dX₁/dt = −k₁₀X₁ − k₁₂X₁ + k₂₁X₂. [[K3 s. 63]] The first two terms decrease the central amount and the third increases it, but only the k₁₀ pathway carries drug out of the system. [[K3 s. 62–63]]</p>
</section>
<section class="wrap blk ders-sec" id="a06b-faz">
  <h2>Two exponential phases · Which process dominates the curve?</h2>
  <p class="intro">In two compartments the early decline is steeper than in one compartment, because distribution to the periphery is added to elimination. [[K3 s. 62]]</p>
  <div class="viz a06b-sekiller"><div class="viz-head"><h3>Separate the semi-logarithmic graph into its components</h3></div><div data-viz="a06b_faz"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative curve and its exponential components. [[K3 s. 62–64]]</p></div>
  <p>The amount equation is solved with Laplace transforms, and the plasma concentration is found by dividing the central amount by V₁. [[K3 s. 63]] The result has the form <b>C = Ae<sup>−αt</sup> + Be<sup>−βt</sup></b>. [[K3 s. 63]]</p>
  <ul><li><b>Total curve.</b> To obtain the measured C, first add the two exponential terms on the concentration scale. [[K3 s. 63]] On a semi-logarithmic graph each term plotted separately gives a straight line, whereas the graph of the measured sum is curved. [[K3 s. 62–63]]</li>
  <li><b>Intercepts.</b> Extending the component lines back to t = 0 gives ln A and ln B, from which A and B are found. [[K3 s. 63]] Initially C₀ = A + B, so for bolus dose X, V₁ = X/(A + B). [[K3 s. 63]] The volume calculated here is V₁, because the bolus is initially given into the central compartment and the measured concentration belongs to this volume. [[K3 s. 62–63]]</li>
  <li><b>Slopes.</b> The slopes of the components are −α and −β, and the time constants are τ<sub>α</sub> = 1/α and τ<sub>β</sub> = 1/β. [[K3 s. 63–64]] Each phase has its own half-life (t½α and t½β). [[K3 s. 64]] Both α and β reflect the combined effect of the three rate constants. [[K3 s. 63–64]]</li>
  <li><b>Early phase.</b> Distribution dominates in the rapid α phase. [[K3 s. 62–63]] As the k₁₂/k₂₁ ratio rises, transfer to the periphery becomes faster relative to return, and the initial fall becomes steeper. [[K3 s. 64]] For fentanyl this ratio is about 4:1, so the plasma level falls very quickly after a bolus. [[K3 s. 64]]</li>
  <li><b>Terminal phase.</b> In the slower β phase, the fall in plasma level is determined both by drug returning from the periphery and by continuing elimination. [[K3 s. 62–63]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a06b-hedef">
  <h2>Three compartments · From distribution to the effect site</h2>
  <p class="intro">The third compartment adds a second peripheral volume (V₃) that exchanges drug more slowly with the central volume. [[K3 s. 58]]</p>
  <div class="viz a06b-sekiller"><div class="viz-head"><h3>Follow distribution and effect delay with propofol</h3></div><div data-viz="a06b_hedef"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative distribution and blood–brain equilibration. [[K3 s. 64–65]]</p></div>
  <p>The infusion enters the central compartment, and the drug leaves the body only from here. [[K3 s. 62–64]] In the model the central volume can represent plasma, V₂ well-perfused tissues and V₃ poorly perfused tissues. [[K3 s. 64]] Distribution to the second compartment is always faster than distribution to the third. [[K3 s. 64]]</p>
  <p>Because of distribution of drug from plasma to muscle and fat, this arrangement is a reasonable model for most anaesthetic agents. [[K3 s. 64]] The volume of distribution at steady state is <b>Vₛₛ = V₁ + V₂ + V₃</b>. [[K3 s. 64]]</p>
  <div class="cols"><div class="card"><h3>The third exponential term</h3>
  <p>When entry into and return from V₃ are also taken into account, the equation becomes C(t) = Ae<sup>−αt</sup> + Be<sup>−βt</sup> + Ge<sup>−γt</sup>. [[K3 s. 64]] G is the coefficient of the third term and γ is its rate constant. [[K3 s. 64]]</p>
  <p>The final phase can be described by a single exponential term. [[K3 s. 64]] The terminal elimination half-life reflects both return from the periphery and removal from the body. [[K3 s. 64]] Therefore the reciprocal of the terminal time constant does not give k₁₀. [[K3 s. 64]] Once the model parameters are determined, k₁₀ can be calculated and <b>Cl = V₁ × k₁₀</b> is found. [[K3 s. 64]]</p>
  <p>To decide which volume to use in this product, read it from the elimination arrow: the drug may also be present in the periphery, but the route by which it leaves the body starts from the central volume. [[K3 s. 62–64]]</p></div>
  <div class="card"><h3>Effect compartment</h3>
  <p>Clinically, with a three-compartment model either the plasma or the effect-site concentration can be targeted. [[K3 s. 65]] In the propofol model the effect site shows the equilibration delay between blood and brain. [[K3 s. 65]]</p>
  <p>No volume is assigned to this site. [[K3 s. 65]] The delayed equilibration with the central level is defined by the elimination rate constant of the effect site, kₑ₀, and the corresponding equilibration half-life is t½kₑ₀. [[K3 s. 65]]</p></div></div>
</section>
<section class="wrap blk ders-sec" id="a06b-p1">
  <h2>Part I · MTF</h2><p>Mark each statement as true or false.</p>
  <div class="viz"><div data-viz="mtf" data-q="far06b-1"></div></div><div class="viz"><div data-viz="mtf" data-q="far06b-2"></div></div><div class="viz"><div data-viz="mtf" data-q="far06b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a06b-p2">
  <h2>Part II · SOE 2 · Pharmacology</h2>
  <div class="card soe-soru"><h3>Opening question</h3><p>After a bolus, the plasma level falls first rapidly and then more slowly. How would you model this course? How would you extend the model to target the effect site for propofol? [[K3 s. 62–65]]</p></div>
  <h3>Answer outline</h3><ol class="iskelet">
  <li>In one compartment the ln C–time graph is a straight line with slope −k. [[K3 s. 59–60]]</li>
  <li>In two compartments, the initial rapid fall is explained by central elimination and simultaneous peripheral distribution. [[K3 s. 62]]</li>
  <li>The terminal decline reflects both drug returning from the periphery and ongoing elimination. [[K3 s. 62–63]]</li>
  <li>The initial concentration is the sum of the two coefficients, giving V₁ = X/(A + B). [[K3 s. 63]]</li>
  <li>The third kinetic volume exchanges drug more slowly with the central compartment, where elimination takes place. [[K3 s. 58]] [[K3 s. 64]]</li>
  <li>The effect compartment has no volume and uses kₑ₀ to model the delay in blood–brain equilibration. [[K3 s. 65]]</li></ol>
  <div class="cols"><div class="note"><b>Draw.</b> Show the transfer from V₁ to the two peripheral volumes and back with separate arrows, and draw the elimination arrow pointing out of the central compartment. [[K3 s. 62–64]] Mark the effect site separately and write kₑ₀ next to the delay. [[K3 s. 65]]</div>
  <div class="note plain"><b>Possible follow-up questions.</b> How does the k₁₂/k₂₁ ratio explain the initial fall in plasma fentanyl concentration? [[K3 s. 64]] How is Cₛₛ calculated in a constant infusion? [[K3 s. 61]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a06b-ozet"><h2>Summary</h2><ul class="ozet">
  <li>After a single bolus, the intercept of the ln C graph gives the initial level and the slope gives the elimination rate constant. [[K3 s. 59]]</li>
  <li>Clearance has units of volume/time, whereas Cl × C has units of amount/time. [[K3 s. 59–60]]</li>
  <li>At steady state, input and output per unit time are equal. [[K3 s. 61]]</li>
  <li>In two compartments distribution dominates the initial fall, and the terminal slope also includes return from the periphery. [[K3 s. 62–63]]</li>
  <li>Three kinetic volumes take part in distribution, and elimination from the body occurs from the central volume. [[K3 s. 64]]</li>
  <li>There is a delay in equilibration of the effect site, and it adds no volume to the model. [[K3 s. 65]]</li></ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="06b"></div>
  <nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/farmakoloji/06a">← 06a · Mathematical concepts</a><a href="#/dersler/farmakoloji/06c">Next: 06c · Non-compartmental models and measuring parameters →</a></nav>
</section>`,
};
