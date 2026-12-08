VERI.sorular = VERI.sorular || {};
VERI.sorular['far06c-1'] = {
  no: 1, kok: 'Areas under the curve and volume of distribution', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 65–67]]',
  onermeler: [
    {t:'The AUMC is the area under the concentration–time curve.', d:false, n:'For the AUMC, the product of concentration and time is placed on the vertical axis. [[K3 s. 65]]'},
    {t:'Dividing the dose by the AUC gives the clearance.', d:true, n:'The AUC is the ratio of dose to clearance. [[K3 s. 65]]'},
    {t:'The volume of distribution can exceed total body water.', d:true, n:'The volume of distribution is an apparent volume derived from the measured concentration. [[K3 s. 66]]'},
    {t:'The steady-state volume of distribution is calculated by dividing clearance by the MRT.', d:false, n:'For Vss, clearance is multiplied by the mean residence time. [[K3 s. 65]]'},
    {t:'Extrapolation from the terminal phase underestimates the total volume when distribution is marked.', d:false, n:'Taking only the terminal phase into account can lead to overestimation of the volume. [[K3 s. 66–67]]'}
  ]
};
VERI.sorular['far06c-2'] = {
  no: 2, kok: 'Clearance and metabolic capacity', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 67–69]]',
  onermeler: [
    {t:'Elimination clearance is the product of the central compartment volume and k₁₀.', d:true, n:'The volume used for loss from the system is V₁. [[K3 s. 67]]'},
    {t:'C₁₃ describes the transfer of the drug between the first and third compartments.', d:true, n:'C₁₃ is the clearance between these two compartments. [[K3 s. 67–68]]'},
    {t:'The rate of metabolism by a saturated enzyme increases in proportion to the substrate concentration.', d:false, n:'Once the enzyme reaches its maximum capacity, increasing the substrate does not raise the rate. [[K3 s. 68]]'},
    {t:'Phenytoin metabolism can become saturated at the upper end of the normal range.', d:true, n:'At this level, a small increase in dose can produce a large increase in concentration. [[K3 s. 68]]'},
    {t:'During a constant-rate infusion, if the input exceeds the maximum elimination rate, the concentration continues to rise linearly.', d:true, n:'Once capacity is exceeded, the difference between input and elimination persists. [[K3 s. 68–69]]'}
  ]
};
VERI.sorular['far06c-3'] = {
  no: 3, kok: 'Logarithm, slope and half-life', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 70–73]]',
  onermeler: [
    {t:'log(w/z) is the sum of log w and log z.', d:false, n:'The logarithm of a quotient is a difference, and the logarithm of a product is a sum. [[K3 s. 70]]'},
    {t:'To convert the natural logarithm to base ten, we multiply by ln 10.', d:false, n:'To convert a natural logarithm to base ten, we divide by ln 10. [[K3 s. 71]]'},
    {t:'In a single compartment, the slope of the line of ln C against time is −k.', d:true, n:'In the equation ln C = ln C₀ − kt, the coefficient of t is −k. [[K3 s. 72]]'},
    {t:'When the concentration falls to half, the product of k and the elapsed time is ln 2.', d:true, n:'Since ln C − ln(C/2) = ln 2, k × t½ = ln 2. [[K3 s. 73]]'},
    {t:'In a single compartment, the half-life is shorter than the time constant.', d:true, n:'t½ is about 0.693 times the time constant. [[K3 s. 73]]'}
  ]
};

(function () {
  const nav = [['alan','Areas under the curve'],['hacim','Volume of distribution'],['klirens','Clearance'],['doyma','Saturation'],['log','Logarithm'],['egim','Slope and time'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
  SAYFALAR['dersler/farmakoloji/06c'] = {
    grup:'dersler', eyebrow:'Pharmacology · Part 1 · Chapter 6 · Lesson 06c',
    baslik:'Non-compartmental models and measurement of parameters',
    lede:'Measuring plasma concentration over time after a single dose allows us to calculate clearance and mean residence time without making assumptions about the volumes into which the drug distributes. [[K3 s. 65]]',
    html:`
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id,ad], i) => `<button type="button" data-scroll="a06c-${id}"><span>${i+1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a06c-alan">
<h2>Two areas from the same measurements</h2>
<p class="intro">In the non-compartmental model, we assess removal of the drug from plasma using the area under the concentration–time curve (AUC). [[K3 s. 65]]</p>
<div class="viz"><div class="viz-head"><h3>Which area are we measuring?</h3></div><div data-viz="a06c_alan"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative curves. [[K3 s. 65]]</p></div>
<ul class="ozet">
<li><b>Clearance (Cl).</b> Since AUC = dose / Cl, we divide the administered dose by the measured area. [[K3 s. 65]]</li>
<li><b>Mean residence time (MRT).</b> The first moment curve is obtained by multiplying the concentration at each measurement by the time of that measurement. [[K3 s. 65]] Dividing the area under this curve (AUMC) by the AUC shows how long the drug stays in the body. [[K3 s. 65]] MRT is analogous to the time constant in the compartment model. [[K3 s. 65]]</li>
<li><b>Steady-state volume of distribution (Vss).</b> Multiplying clearance by mean residence time gives the volume. [[K3 s. 65]] Substituting the two areas, Vss = (dose/AUC) × (AUMC/AUC) = dose × AUMC / AUC². [[K3 s. 67]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="a06c-hacim">
<h2>How is the volume of distribution estimated?</h2>
<p class="intro">The volume of distribution (Vd) is an apparent volume that explains the measured plasma concentration. It does not correspond to a specific physiological volume and can greatly exceed total body water. [[K3 s. 66]]</p>
<div class="viz"><div class="viz-head"><h3>Three approaches to the total volume</h3></div><div data-viz="a06c_hacim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative comparison of methods. [[K3 s. 66–67]]</p></div>
<p>Vd, clearance and time constants are used to compare how long drugs persist in the body. [[K3 s. 66]] Vd is given in litres or, by weight, in L/kg. [[K3 s. 66]] Molecular size, lipid solubility and electrical charge affect drug distribution. [[K3 s. 66]]</p>
<div class="tbl-wrap"><table class="tbl a06c-tablo"><thead><tr><th>Drug</th><th>What explains the volume of distribution?</th></tr></thead><tbody>
<tr><th>Propofol</th><td>It is highly soluble in lipids, and its Vd is about 250 L. [[K3 s. 66]]</td></tr>
<tr><th>Vecuronium and atracurium</th><td>Both are charged molecules, and their Vd is about 19 L and 11 L respectively. [[K3 s. 66]]</td></tr>
<tr><th>Chloroquine</th><td>The Vd of this antimalarial exceeds 10 000 L. [[K3 s. 66]] Tissue binding, especially intracellular sequestration, can explain very large volumes. [[K3 s. 66]]</td></tr>
</tbody></table></div>
<p>In liver and kidney disease, the relative volumes of the fluid compartments change and Vd increases. [[K3 s. 66]]</p>
<h3>Distinguish the initial volume from the total volume</h3>
<ul class="ozet">
<li><b>Simple model.</b> Dividing the initial dose X by the plasma concentration immediately after administration gives Vd = X/C₀. [[K3 s. 66]]</li>
<li><b>Central volume.</b> In a multicompartment model, the drug is initially distributed to the central volume. [[K3 s. 66]] The book estimates the initial volume as V<sub>initial</sub> = X/A, from the concentration A corresponding to the vertical-axis intercept of the rapid distribution phase. [[K3 s. 66]]</li>
<li><b>Protein binding.</b> In the book’s comparison, high binding is associated with a larger central volume. [[K3 s. 66]] Propofol is 98% protein bound; its central volume is about 16 L, while the true plasma volume is about 3 L. [[K3 s. 66]]</li>
</ul>
<p>The total volume of distribution is the sum of the volumes in the model. [[K3 s. 66]] In the figure, select first the method that uses a single intercept, then the two methods that use the area under the curve. [[K3 s. 66–67]]</p>
<ul class="ozet">
<li><b>Vextrap.</b> On the semilogarithmic plot, extend the terminal line to time zero and find the concentration (M) corresponding to the intercept. [[K3 s. 66]] The intercept gives ln M, and the denominator in the volume calculation is M. [[K3 s. 66]] X/M represents only the terminal phase and, especially when distribution is marked, can substantially overestimate the total volume. [[K3 s. 66–67]]</li>
<li><b>Varea.</b> Divide the clearance found from the AUC by β in a two-compartment model, or by γ in a three-compartment model. [[K3 s. 67]] The reciprocal of the terminal time constant is thus used in place of the mean rate constant of removal from plasma. [[K3 s. 67]] When distribution and redistribution are marked, β underestimates this rate and therefore overestimates the volume. [[K3 s. 67]] In a two-compartment model, the calculation can be written in two equivalent ways: Varea = Cl/β and Varea = X/(AUC × β). [[K3 s. 67]] It is easily calculated from experimental data and is a better estimate than Vextrap. [[K3 s. 67]]</li>
<li><b>Vss.</b> The non-compartmental calculation gives a volume estimate independent of elimination. [[K3 s. 67]] The order of the estimates is Vextrap &gt; Varea &gt; Vss, and Vss is usually closer to Varea. [[K3 s. 67]]</li>
</ul>
<div class="note plain"><b>Atlas note.</b> When listing the parameters, the book calls α, β and γ “time constants”. These are the rate constants of the phases; the time constants are their reciprocals.</div>
</section>
<section class="wrap blk ders-sec" id="a06c-klirens">
<h2>What does clearance measure?</h2>
<p class="intro">Clearance is the volume of plasma effectively cleared of the drug per unit time. It is usually expressed in mL/min. [[K3 s. 67]]</p>
<div class="viz"><div class="viz-head"><h3>Two different products, similar clearances</h3></div><div data-viz="a06c_klirens"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">For both drugs, the bar length shows the equivalent plasma volume in litres. [[K3 s. 67]]</p></div>
<ul class="ozet">
<li><b>Elimination.</b> In a single compartment, clearance is the product of Vd and the elimination rate constant. [[K3 s. 67]] In multiple compartments, loss from the system is given by V₁ × k₁₀. [[K3 s. 67]] In practice, clearance is often calculated as dose/AUC. [[K3 s. 67]]</li>
<li><b>Propofol.</b> Since k₁₀ ≈ 0.12, the amount of drug removed per unit time corresponds to about one eighth of the central volume. [[K3 s. 67]]</li>
<li><b>Remifentanil.</b> It has a smaller central volume and a higher k₁₀ than propofol. [[K3 s. 67]] As the central volume gets smaller, one of the factors decreases, while as the rate constant rises, the other increases. [[K3 s. 67]] The book gives the result of the product 5.1 × 0.5 as about “2.5 litres”. [[K3 s. 67]]</li>
<li><b>Intercompartmental transfer.</b> C₁₂ is the clearance between the first and second compartments, and C₁₃ that between the first and third. [[K3 s. 67–68]] When volumes are comparable, a higher intercompartmental clearance means faster distribution and redistribution. [[K3 s. 68]]</li>
</ul>
<div class="note plain"><b>Atlas note.</b> The book writes the remifentanil clearance as “2.5 litres”. The correct unit in this example is L/min.</div>
</section>
<section class="wrap blk ders-sec" id="a06c-doyma">
<h2>When elimination capacity is exceeded</h2>
<p class="intro">In metabolism, the enzyme is usually in excess relative to the substrate, so enzyme capacity does not limit the rate and elimination is first order. [[K3 s. 68]]</p>
<div class="viz"><div class="viz-head"><h3>Watch a constant-rate infusion</h3></div><div data-viz="a06c_doyma"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative concentration–time curve. [[K3 s. 68–69]]</p></div>
<p>Some processes are first order at low doses and zero order at higher doses. [[K3 s. 68]] In the figure, as we move from A towards B, the plasma level rises, but the rate of rise gradually slows. [[K3 s. 69]] After B, the liver enzymes are usually working at maximum capacity and the slope of the line stays constant. [[K3 s. 69]]</p><p>In zero-order kinetics, also known as saturation kinetics, the enzyme is at maximum capacity, and elimination per unit time remains constant even if the substrate increases. [[K3 s. 68]]</p>
<div class="tbl-wrap"><table class="tbl a06c-tablo"><thead><tr><th>Example</th><th>Under what condition?</th></tr></thead><tbody>
<tr><th>Ethanol</th><td>After moderate intake, metabolism proceeds at a relatively constant rate. [[K3 s. 68]] A cofactor that is scarce in the alcohol dehydrogenase pathway limits the rate. [[K3 s. 68]]</td></tr>
<tr><th>Phenytoin</th><td>Its metabolism can become saturated at the upper end of the normal range. [[K3 s. 68]]</td></tr>
<tr><th>Thiopental</th><td>During a long infusion, such as in the treatment of status epilepticus, its kinetics change to zero order. [[K3 s. 68]]</td></tr>
</tbody></table></div>
<ul class="ozet">
<li><b>Dose increase.</b> At the upper end of the therapeutic range, a small dose increase can raise the plasma level greatly and lead to toxicity. [[K3 s. 68]] With phenytoin, the plasma concentration must be monitored to avoid toxic levels. [[K3 s. 68]]</li>
<li><b>Accumulation.</b> If the rate of administration exceeds the maximum rate of elimination, steady state cannot be reached. [[K3 s. 68–69]] The plasma level continues to rise while the drug is being given, and toxicity can be fatal. [[K3 s. 68]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="a06c-log">
<h2>Multiplication, division and change of base with logarithms</h2>
<p class="intro">The base-ten logarithm is the exponent we obtain when we write a number as a power of 10. [[K3 s. 70]]</p>
<div class="viz"><div class="viz-head"><h3>Two operations with 13 and 257</h3></div><div data-viz="a06c_log"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Logarithm and antilogarithm values are given with the book’s rounding. [[K3 s. 69–70]]</p></div>
<p>If w = 10<sup>x</sup> and z = 10<sup>y</sup>, then log w = x and log z = y. [[K3 s. 69]] Since log(wz) = x + y, in multiplication we add the exponents, and since log(w/z) = x − y, in division we subtract them. [[K3 s. 69–70]]</p>
<ul class="ozet">
<li><b>Read the table.</b> In the book’s example, the logarithms of numbers in the range 1–9.999 are tabulated in the range 0–0.999. [[K3 s. 69]] For the antilogarithm, split the exponent into an integer and a positive decimal part. [[K3 s. 69–70]]</li>
<li><b>Multiplication.</b> The logarithms of 13 and 257 are about 1.1139 and 2.4100. [[K3 s. 69]] Adding them gives 3.5239, but this is still the logarithm of the product. [[K3 s. 69]] Since 10<sup>3.5239</sup> = 10³ × 10<sup>0.5239</sup> and antilog(0.5239) ≈ 3.341, the result is 1000 × 3.341 = 3341. [[K3 s. 69–70]]</li>
<li><b>Division.</b> The difference of the same two logarithms is 1.1139 − 2.4100 = −1.2961. [[K3 s. 70]] Because the table contains no negative logarithms, we split −1.2961 as −2 + 0.7039. [[K3 s. 70]] We can thus write 10<sup>−1.2961</sup> = 10<sup>−2</sup> × 10<sup>0.7039</sup> and look up only the positive decimal part in the table. [[K3 s. 70]] Since antilog(0.7039) ≈ 5.057, the quotient is 0.01 × 5.057 ≈ 0.05057. [[K3 s. 70]] A calculator can perform multiplication and division more precisely than the table. [[K3 s. 70]]</li>
</ul>
<h3>When the base changes</h3>
<ul class="ozet">
<li><b>Read the exponent.</b> For 10⁻³, 10², 10⁴ and 10<sup>x</sup>, the log values are −3, 2, 4 and x respectively. [[K3 s. 70]] For e⁻², e⁴, e⁷ and e<sup>t</sup>, the ln values are −2, 4, 7 and t, so ln(e<sup>−kt</sup>) = −kt. [[K3 s. 70]]</li>
<li><b>Bring the exponent forward.</b> e⁴ is the product of four e’s, so log(e⁴) is the sum of four log e’s, that is, 4 log e. [[K3 s. 71]] Similarly, ln(10<sup>y</sup>) = y ln 10. [[K3 s. 71]]</li>
<li><b>The same C, two notations.</b> Taking the natural logarithm of both sides of C = e<sup>ln C</sup> = 10<sup>log C</sup> gives ln C = (log C) ln 10. [[K3 s. 71]] Since ln 10 ≈ 2.302, log C ≈ ln C / 2.302 ≈ 0.434 ln C. [[K3 s. 71]]</li>
<li><b>In the opposite direction.</b> Taking the base-ten logarithm of the same equality gives log C = (ln C) log e. [[K3 s. 71–72]] Thus ln C = log C / log e, and log e ≈ 0.434. [[K3 s. 72]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="a06c-egim">
<h2>From the slope of the line to the half-life</h2>
<p class="intro">In the single-compartment model, choosing a logarithmic concentration axis turns the exponential decay into a straight line from which we can find k and C₀. [[K3 s. 72]]</p>
<div class="viz"><div class="viz-head"><h3>Change the vertical axis</h3></div><div data-viz="a06c_egim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Schematic/qualitative graphs; the slopes are given in the equations. [[K3 s. 72]]</p></div>
<p>In the expression C = C₀e<sup>−kt</sup>, the base is e, so the natural logarithm makes the operation easier. [[K3 s. 72]] The product becomes a sum, and ln C = ln C₀ + ln(e<sup>−kt</sup>) = ln C₀ − kt. [[K3 s. 72]] The intercept on the vertical axis is ln C₀, and the slope of the line is −k. [[K3 s. 72]]</p><p>When we expand the product in base ten, we obtain log C = log C₀ + log(e<sup>−kt</sup>). [[K3 s. 72]] Since the last term is ln(e<sup>−kt</sup>)/2.302, log C ≈ log C₀ − kt/2.302 ≈ log C₀ − 0.434kt. [[K3 s. 72]]</p>
<h3>How long does it take for the concentration to halve?</h3>
<ol class="iskelet">
<li><b>Isolate time.</b> t = (ln C₀ − ln C)/k. [[K3 s. 73]]</li>
<li><b>Choose two time points.</b> If C is measured at time t₁ and C/2 at time t₂, then t½ = t₂ − t₁. [[K3 s. 73]]</li>
<li><b>Take the difference.</b> The first time is (ln C₀ − ln C)/k, and the second is (ln C₀ − ln(C/2))/k. [[K3 s. 73]] In the difference of the two times, the ln C₀ terms cancel, and the remaining expression is k × t½ = ln C − ln(C/2). [[K3 s. 73]]</li>
<li><b>Express the difference as a log ratio.</b> The right-hand side is ln[C/(C/2)] = ln 2 ≈ 0.693. [[K3 s. 73]] Since k = 1/τ, t½ ≈ 0.693 τ, that is, the half-life is shorter than the time constant. [[K3 s. 73]]</li>
</ol>
</section>
<section class="wrap blk ders-sec" id="a06c-p1">
<h2>Part I · Multiple true–false</h2><p>Evaluate each statement independently and check your reasoning.</p>
<div class="viz"><div data-viz="mtf" data-q="far06c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far06c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far06c-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a06c-p2">
<h2>Part II · SOE 2 · Pharmacology</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>You have measured plasma concentrations over time after a known dose. How do you find clearance, mean residence time and steady-state volume of distribution without assuming compartment volumes? How do you derive the half-life in a single-compartment exponential decay?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>Plot C against time to find the AUC, and calculate clearance by dividing the dose by the AUC. [[K3 s. 65]]</li>
<li>Multiply each C by its measurement time t, plot against t and find the AUMC. [[K3 s. 65]]</li>
<li>AUMC/AUC is the mean residence time of the drug in the body. [[K3 s. 65]]</li>
<li>Multiply clearance by this time to obtain Vss. [[K3 s. 65]]</li>
<li>Find k from the slope of the ln C–time line. [[K3 s. 72]] The time taken for the concentration to halve is t½ = ln 2/k. [[K3 s. 73]]</li>
</ol>
<div class="note"><b>Draw.</b> Shade the areas on the C–t and (t × C)–t graphs. [[K3 s. 65]] On a separate ln C–t graph, show the two points corresponding to C and C/2 and the time difference between them. [[K3 s. 72–73]]</div>
<h3>Possible follow-up questions</h3><ul><li>Why do Vextrap and Varea give different estimates? [[K3 s. 66–67]]</li><li>Why are the clearances of propofol and remifentanil similar? [[K3 s. 67]]</li><li>How does the curve change if the infusion rate exceeds the elimination capacity? [[K3 s. 68–69]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a06c-ozet"><h2>Summary</h2><ul class="ozet">
<li>Dose/AUC gives clearance, and AUMC/AUC gives the mean residence time. [[K3 s. 65]]</li>
<li>Vss = Cl × MRT is the smallest of the three total volume estimates. [[K3 s. 65–67]]</li>
<li>The clearance that determines loss from the system is V₁ × k₁₀. [[K3 s. 67]]</li>
<li>In saturated elimination, if constant input exceeds removal, the plasma level rises linearly. [[K3 s. 68–69]]</li>
<li>On the ln C–time line the slope is −k, and the half-life is ln 2/k. [[K3 s. 72–73]]</li>
</ul><div data-viz="tamam" data-modul="farmakoloji" data-bolum="06c"></div>
<nav class="ders-gec"><a href="#/dersler/farmakoloji/06b">← 06b · Compartment models</a><a href="#/dersler/farmakoloji/07a">Next: 07a · Propofol, remifentanil and manual TIVA →</a></nav>
</section>`
  };
})();
