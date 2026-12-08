VERI.sorular = VERI.sorular || {};
VERI.sorular['far06a-1'] = {
  no: 1, kok: 'Model assumptions and exponential processes', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 52–54]]',
  onermeler: [
    { t: 'The volume of the virtual compartment gives the measured plasma volume.', d: false, n: 'The model does not assume that it represents real fluid volumes. [[K3 s. 52]]' },
    { t: 'The starting value of the simple washout curve after a bolus is C₀.', d: true, n: 'At t = 0 the exponential multiplier is one and C = C₀. [[K3 s. 53–54]]' },
    { t: 'After one time constant, about 63% of the initial concentration remains.', d: false, n: 'About 63% has been eliminated and the remaining concentration is C₀/e. [[K3 s. 53]]' },
    { t: 'During a constant-rate infusion, the rise in concentration slows as steady state is approached.', d: true, n: 'The slope of the accumulation curve decreases as it approaches the level Cₛₛ. [[K3 s. 53–54]]' },
    { t: 'The time constant is shorter than the half-life.', d: false, n: 'Because e is greater than 2, reaching C/e takes longer than reaching C/2. [[K3 s. 53]]' },
  ],
};
VERI.sorular['far06a-2'] = {
  no: 2, kok: 'Exponents and logarithms', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 54–56]]',
  onermeler: [
    { t: 'The logarithm of 1000 to base 10 is 3.', d: true, n: 'The third power of 10 is 1000. [[K3 s. 54–55]]' },
    { t: 'When the base changes, the logarithm of 1 also changes.', d: false, n: 'All logarithmic curves pass through the point (1, 0). [[K3 s. 55]]' },
    { t: 'In the notation ln x, the base is e.', d: true, n: 'The natural logarithm gives the exponent used when writing a number as a power of e. [[K3 s. 55–56]]' },
    { t: 'ln 2 is approximately 0.693.', d: true, n: 'e to the power of about 0.693 is 2. [[K3 s. 56]]' },
    { t: 'As x approaches zero from the right, log x approaches zero.', d: false, n: 'As x approaches zero from above, log x tends to negative infinity. [[K3 s. 55]]' },
  ],
};
VERI.sorular['far06a-3'] = {
  no: 3, kok: 'Slope and area on the concentration–time curve', kagit: 'Paper A · Pharmacology', kaynak: '[[K3 s. 56–57]]',
  onermeler: [
    { t: 'In first-order elimination, the slope of the curve is constant.', d: false, n: 'Because the slope is −kC, it changes with the concentration. [[K3 s. 56]]' },
    { t: 'In linear kinetics, the rate of elimination is proportional to the first power of C.', d: true, n: 'In the simple one-compartment model this relationship takes the form dC/dt = −kC. [[K3 s. 56]]' },
    { t: 'For some drugs, when elimination becomes saturated, the concentration–time graph becomes a straight line.', d: true, n: 'In zero-order elimination, the concentration falls at a constant rate. [[K3 s. 56]]' },
    { t: 'The integral gives the area between two chosen limits on the time axis.', d: true, n: 'The integral of concentration with respect to time measures the area under the curve over that interval. [[K3 s. 57]]' },
    { t: 'For the total area, the upper limit of integration with respect to time is infinity.', d: true, n: 'To calculate the total area, integrate from time zero to infinity. [[K3 s. 57]]' },
  ],
};

const A06A_NAV = [
  ['model', 'Model'], ['ustel', 'Exponential processes'], ['log', 'Logarithm'],
  ['turev', 'Derivative'], ['alan', 'Integral'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Summary'],
];

SAYFALAR['dersler/farmakoloji/06a'] = {
  grup: 'dersler', eyebrow: 'Pharmacology · Part 1 · Chapter 6 · Lesson 06a', baslik: 'Mathematical concepts',
  lede: 'After a bolus, the plasma concentration falls first rapidly, then more slowly. [[K3 s. 53]] The slope at one point on the same curve gives the instantaneous rate of change, and the area between two times gives the integral of concentration over that interval. [[K3 s. 56–57]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${A06A_NAV.map(([id, ad]) => `<button type="button" data-scroll="a06a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a06a-model">
  <h2>What does a model predict?</h2>
  <p class="intro">Pharmacokinetics studies how the body handles an administered drug. [[K3 s. 52]]</p>
  <div class="viz"><div class="viz-head"><h3>Plasma level after a bolus and during an infusion</h3></div><div data-viz="a06a_model"></div><p class="viz-cap" aria-live="polite">As the dose and dosing interval change, the concentration profile predicted by the model changes too. [[K3 s. 52]]</p><p class="viz-foot">Schematic/qualitative · The syringe and the curve show the same time period. [[K3 s. 52]]</p></div>
  <p>The equations of a compartmental model are derived from experimental observations. [[K3 s. 52]] When the dose, dosing interval or infusion is changed, the model gives the plasma concentration expected over time. [[K3 s. 52]] Because a relationship exists between plasma concentration and pharmacodynamic effect, the model also helps to predict the magnitude and duration of the clinical effect. [[K3 s. 52]]</p>
  <div class="cols">
    <div class="card"><h3>Volume assumption</h3><p>The compartment volume is virtual. [[K3 s. 52]] It does not directly represent plasma or extracellular fluid volume. [[K3 s. 52]] Matching a compartment to well-perfused or poorly perfused tissues is useful, but this correspondence only approximates the underlying physiology. [[K3 s. 52]]</p></div>
    <div class="card"><h3>Limits of the observations</h3><p>The parameters of clinical models were derived from a small number of patients. [[K3 s. 52]] The infusions in the studies were shorter than the longest infusions given in clinical practice. [[K3 s. 52]]</p></div>
  </div>
  <p>Once a target plasma level is chosen, the same relationship can guide administration. [[K3 s. 52]] A computer can be programmed to vary the infusion rate over time so as to reach the target level and thus the desired therapeutic effect. [[K3 s. 52]]</p>
  <p>Calculating the infusion rate from the model uses the exponential function, logarithm, derivative and integral. [[K3 s. 52]] A function defines a single y value for each value x of the independent variable: y = f(x). [[K3 s. 52]] Here time is the independent variable and concentration the dependent variable: C = f(t). [[K3 s. 52–53]]</p>
</section>
<section class="wrap blk ders-sec" id="a06a-ustel">
  <h2>What changes in exponential processes?</h2>
  <p class="intro">After a single bolus, the fall is rapid while the concentration is high. [[K3 s. 53]] In equal periods of time, the same fraction of the concentration is eliminated. [[K3 s. 53]]</p>
  <div class="viz"><div class="viz-head"><h3>How much remains and how much accumulates in the same time?</h3></div><div data-viz="a06a_ustel"></div><p class="viz-cap" aria-live="polite">After a single bolus, the washout curve starts at C₀ and approaches zero. [[K3 s. 53–54]]</p><p class="viz-foot">The bolus curve is scaled to the initial concentration and the infusion curve to the steady-state concentration. [[K3 s. 53–54]]</p></div>
  <div class="cols">
    <div class="card"><h3>Bolus · washout</h3><p>In the simplest one-compartment model, <b>C = C₀e<sup>−kt</sup></b>. [[K3 s. 53]] The initial level is set by C₀ and the steepness of the curve by the elimination rate constant k. [[K3 s. 53]] Once these two constants are given, the washout curve of the drug is defined. [[K3 s. 53]]</p></div>
    <div class="card"><h3>Infusion · accumulation</h3><p>With a constant-rate infusion, <b>C = C<sub>ss</sub>(1 − e<sup>−kt</sup>)</b>. [[K3 s. 54]] The concentration is initially zero, and the same k determines the approach to the steady-state level C<sub>ss</sub>. [[K3 s. 54]] Although the concentration rises, the sign of the exponential term is negative because the rise slows. [[K3 s. 53–54]]</p></div>
  </div>
  <p>Follow the two curves from left to right. The bolus shows a decrease and the infusion an increase, but on both curves the vertical distance covered in a time interval becomes progressively smaller. [[K3 s. 53–54]] An upward slope alone does not establish positive exponential growth. [[K3 s. 53–54]]</p>
  <h3>Two measures of time on the washout curve</h3>
  <ul><li><b>Time constant (τ = 1/k).</b> After one τ, C falls to C/e and about 63% of the washout is complete. [[K3 s. 53]] After three τ the process is almost complete. [[K3 s. 53]]</li>
  <li><b>Half-life (t½).</b> After one t½, C falls to C/2. [[K3 s. 53]] After five half-lives the washout is almost complete. [[K3 s. 53]] Because e is greater than 2, τ is longer than t½. [[K3 s. 53]]</li></ul>
  <p>Trace upwards from t½ to the curve and read the concentration on the vertical axis. It is half the initial value. [[K3 s. 53]] At the τ mark further to the right, 1/e of the initial value remains. [[K3 s. 53]] How much time has elapsed since the start determines how the remaining concentration is read. [[K3 s. 53]]</p>
  <h3>Positive exponential growth</h3>
  <p>The general form is y = An<sup>ax</sup>, where n is the base, x is the variable in the exponent, and A and a are constants. [[K3 s. 53]] The base can vary, but working with e is easy because e<sup>x</sup> is the only function whose derivative and integral equal itself. [[K3 s. 53]] e is transcendental and irrational: it cannot be written as a ratio of integers and its decimal expansion is infinite. [[K3 s. 53]]</p>
  <aside class="note plain"><b>Atlas note.</b> The book gives the first digits of e as 2.716… The correct value is 2.718…</aside>
  <p>In positive exponential growth (y = Ae<sup>ax</sup>, with A and a positive), the tangent becomes progressively steeper. [[K3 s. 53]] An investment growing with compound interest and bacterial multiplication are examples. [[K3 s. 53]] A single bacterium divides in two, and each of the two resulting bacteria divides in turn. [[K3 s. 54]] If the time between divisions is d, the number at time t is N = 2<sup>t/d</sup>. [[K3 s. 54]]</p>
</section>
<section class="wrap blk ders-sec" id="a06a-log">
  <h2>Which exponent does the logarithm give?</h2>
  <p class="intro">When you write a positive number x as 10<sup>y</sup>, the exponent is the logarithm of x to base 10. [[K3 s. 54–55]]</p>
  <div class="viz"><div class="viz-head"><h3>Select a number, read the exponent</h3></div><div data-viz="a06a_log"></div><p class="viz-cap" aria-live="polite">Because the zeroth power of 10 is 1, log 1 = 0. [[K3 s. 55]]</p><p class="viz-foot">Exponents are relative to the selected base. [[K3 s. 54–56]]</p></div>
  <p>When you select 1000, the graph shows which power of 10 gives 1000 (10³ = 1000), and the reading below the graph shows the same operation written as a logarithm (log 1000 = 3). [[K3 s. 54–55]] When you select 5, the exponent is not a whole number: 5 is approximately 10 to the power 0.699. [[K3 s. 54–55]]</p>
  <p>y = log x and x = 10<sup>y</sup> describe the same relationship, so x = 10<sup>log x</sup>. [[K3 s. 54–55]] Every logarithmic curve passes through the point (1, 0). [[K3 s. 55]] For base 10, the curve has no upper bound, and as x approaches zero from the right, log x goes to negative infinity. [[K3 s. 55]] A negative number has no real logarithm. [[K3 s. 55]]</p>
  <aside class="note plain"><b>Atlas note.</b> The book describes the asymptote as lying on the x axis. The correct asymptote is the line x = 0, that is, the y axis.</aside>
  <p>For log x the base is 10, for ln x it is e, and for log<sub>n</sub> x it is n. [[K3 s. 56]] In pharmacokinetics the exponential term has base e, so the natural logarithm is used in the logarithmic transformation. [[K3 s. 55–56]] The value ln 2 ≈ 0.693 links the two times: t½ = τ ln 2. [[K3 s. 53–56]] The appendix gives further details on working with exponential and logarithmic equations (p. 69). [[K3 s. 56]]</p>
</section>
<section class="wrap blk ders-sec" id="a06a-turev">
  <h2>The derivative: how fast is the concentration changing at a given instant?</h2>
  <p class="intro">The slope of the tangent drawn at a point on the C–time graph is the rate of change of concentration at that moment (dC/dt). [[K3 s. 56]]</p>
  <div class="viz"><div class="viz-head"><h3>Move the tangent along the curve</h3></div><div data-viz="a06a_turev"></div><p class="viz-cap" aria-live="polite">At an early point, C is high, so the downward slope of the tangent is steeper. [[K3 s. 56]]</p><p class="viz-foot">Schematic/qualitative · The triangle built with the dashed tangent shows the vertical change corresponding to the same time interval. [[K3 s. 56]]</p></div>
  <div class="cols"><div class="card"><h3>First order</h3><p>In the simple one-compartment model, the rate of elimination is proportional to the first power of C. [[K3 s. 56]] The differential equation is <b>dC/dt = −kC</b>, and this is called linear kinetics. [[K3 s. 56]]</p></div>
  <div class="card"><h3>Zero order</h3><p>For some drugs, when elimination processes become saturated, C falls at a constant rate. [[K3 s. 56]] In the equation <b>dC/dt = −k</b> the rate is independent of C (C<sup>0</sup> = 1), and the graph is a straight line. [[K3 s. 56]]</p></div></div>
  <p>To find the slope of the tangent in first-order elimination, differentiate C₀e<sup>−kt</sup> with respect to time. [[K3 s. 56]] The exponential term is retained and the factor −k, the derivative of −kt in the exponent with respect to time, appears. [[K3 s. 56]] The initial concentration C₀ remains as a constant multiplier. [[K3 s. 53–56]]</p>
  <aside class="note plain"><b>Atlas note.</b> In an intermediate line the book writes the derivative of C₀e<sup>−kt</sup> as −C₀e<sup>−kt</sup>. The correct derivative is −kC₀e<sup>−kt</sup> = −kC.</aside>
</section>
<section class="wrap blk ders-sec" id="a06a-alan">
  <h2>Integral: how much area lies between two times?</h2>
  <p class="intro">Integrating concentration with respect to time means calculating the area under the curve between two chosen times. [[K3 s. 57]]</p>
  <div class="viz"><div class="viz-head"><h3>Follow the limits of the integral</h3></div><div data-viz="a06a_alan"></div><p class="viz-cap" aria-live="polite">Read the coloured area between the two time limits. [[K3 s. 57]]</p><p class="viz-foot">Schematic/qualitative · In the total-area view, the curve continues to the right of the drawing. [[K3 s. 57]]</p></div>
  <p>When two times are selected, read only the region between the curve and the time axis lying between these times. [[K3 s. 57]] To study the whole washout in pharmacokinetics, take the lower limit to the moment the drug is given and the upper limit to infinity. [[K3 s. 53–57]]</p>
  <p>The total area is written <b>∫₀<sup>∞</sup> C₀e<sup>−kt</sup> dt</b>. [[K3 s. 57]] The “dt” indicates that we are integrating over time. [[K3 s. 57]]</p>
  <p>Integration is the inverse of differentiation. [[K3 s. 57]] If the equation dC/dt = −kC is integrated, knowing also that the concentration must tend to zero as time tends to infinity, the washout curve C = C₀e<sup>−kt</sup> is obtained again. [[K3 s. 57]]</p>
</section>
<section class="wrap blk ders-sec" id="a06a-p1"><h2>Part I · MTF</h2><p>Mark each statement as true or false.</p>
<div class="viz"><div data-viz="mtf" data-q="far06a-1"></div></div><div class="viz"><div data-viz="mtf" data-q="far06a-2"></div></div><div class="viz"><div data-viz="mtf" data-q="far06a-3"></div></div></section>
<section class="wrap blk ders-sec" id="a06a-p2"><h2>Part II · SOE 2 · Pharmacology</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>Draw the washout curve after a bolus. How would you explain the starting value, the time constant, the slope of the tangent and the total area under the curve?</p></div>
<h3>Answer outline</h3><ol class="iskelet">
<li>I put time on the horizontal axis and C on the vertical axis, and start the curve at C₀ at t = 0. [[K3 s. 53–54]]</li>
<li>In the simple model C = C₀e<sup>−kt</sup>, so the curve approaches zero. [[K3 s. 53–54]]</li>
<li>I mark C₀/e after one time constant (τ = 1/k) and C₀/2 after one half-life. [[K3 s. 53]]</li>
<li>The slope of the tangent is −kC, and as C falls the absolute value of the slope becomes smaller. [[K3 s. 56]]</li>
<li>I write the area under the curve from t = 0 to infinity as ∫₀<sup>∞</sup> C₀e<sup>−kt</sup> dt. [[K3 s. 57]]</li></ol>
<p class="note"><b>Draw.</b> Show t½ and τ on the curve, draw tangents at one early and one late point, and shade the total area. [[K3 s. 53–57]]</p>
<h3>Possible follow-up questions</h3><ul><li>Which level does the asymptote show in a constant-rate infusion?</li><li>Which two times does ln 2 relate?</li><li>What can happen to the tangent when elimination becomes saturated?</li></ul></section>
<section class="wrap blk ders-sec" id="a06a-ozet"><h2>Summary</h2><ul class="ozet">
<li>From the mode of administration, the model helps to predict the plasma concentration and the related clinical effect. [[K3 s. 52]]</li>
<li>The bolus curve approaches zero and the constant-rate infusion curve approaches the steady-state concentration. [[K3 s. 53–54]]</li>
<li>At one τ, C/e remains; at one t½, C/2 remains. [[K3 s. 53]]</li>
<li>ln 2 is approximately 0.693 and gives the ratio of half-life to time constant. [[K3 s. 53–56]]</li>
<li>The slope is −kC for first-order elimination and −k for zero-order elimination. [[K3 s. 56]]</li>
<li>The time limits of the total area are 0 and ∞. [[K3 s. 57]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="06a"></div>
<nav class="ders-gec"><a href="#/dersler/farmakoloji/05">← 5 · Isomerism</a><a href="#/dersler/farmakoloji/06b">Next: 06b · Compartment models →</a></nav></section>`,
};
