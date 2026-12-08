VERI.sorular = VERI.sorular || {};
VERI.sorular['fk27-1'] = {
  no: 1, kok: 'Numbers, scales and functions', kagit: 'Paper A · Physics', kaynak: '[[K6 s. 426–432]]',
  onermeler: [
    {t:'The number of significant figures counts only the digits after the decimal point.',d:false,n:'Significant figures can occur on both sides of the decimal point. [[K6 s. 426]]'},
    {t:'The number 0.333… can be written as the ratio of two integers.',d:true,n:'This recurring decimal equals the fraction 1/3. [[K6 s. 428]]'},
    {t:'In a solution of pH 7.1, the hydrogen ion concentration is about half that at pH 7.4.',d:false,n:'The concentrations are about 80 and 40 nmol/L respectively, so the concentration in the first solution is about twice as high. [[K6 s. 430]]'},
    {t:'The gradient of a linear function varies with x.',d:false,n:'Along a straight line, the ratio of the change in y to the change in x is constant. [[K6 s. 431]]'},
    {t:'The degree of a polynomial is determined by the highest power with a non-zero coefficient.',d:true,n:'In a second-degree polynomial the highest power is x². [[K6 s. 432]]'}
  ]
};
VERI.sorular['fk27-2'] = {
  no: 2, kok:'Angle, gradient and area', kagit:'Paper A · Physics', kaynak:'[[K6 s. 432–439]]',
  onermeler:[
    {t:'The hypotenuse is opposite the right angle.',d:true,n:'The longest side of a right-angled triangle lies opposite the 90° angle. [[K6 s. 432]]'},
    {t:'The phase difference between sine and cosine is π radians.',d:false,n:'The phase difference is π/2 radians, that is, 90°. [[K6 s. 435]]'},
    {t:'The derivative of a constant with respect to x is zero.',d:true,n:'The value of the constant does not change as x changes. [[K6 s. 436]]'},
    {t:'The constant of integration cancels when evaluating a definite integral.',d:true,n:'When the values at the upper and lower limits are subtracted, the same constant is subtracted from itself. [[K6 s. 437–438]]'},
    {t:'On a flow–time graph, the gradient of the inspiratory region gives the inspiratory volume.',d:false,n:'Volume is given by the integral of flow with respect to time. [[K6 s. 439]]'}
  ]
};
VERI.sorular['fk27-3'] = {
  no:3, kok:'Exponential change and elimination', kagit:'Paper A · Physics', kaynak:'[[K6 s. 440–444]]',
  onermeler:[
    {t:'With simple interest, second-year interest is calculated on the total balance at the end of the first year.',d:false,n:'With simple interest, interest is calculated on the original principal each year. [[K6 s. 442]]'},
    {t:'If the number of coins doubles on successive squares, the increase is exponential.',d:true,n:'If the first square has two coins, the number of coins on the nth square is 2ⁿ. [[K6 s. 440–441]]'},
    {t:'In first-order elimination, the rate of fall in concentration is proportional to the plasma concentration at that moment.',d:true,n:'As the concentration falls, the amount removed per unit time decreases. [[K6 s. 443]]'},
    {t:'When the elimination constant is larger, the concentration falls faster.',d:true,n:'A larger elimination constant corresponds to a faster decline at the same concentration. [[K6 s. 443–444]]'},
    {t:'After one half-life, 50% of the concentration at the start of that interval remains.',d:true,n:'The half-life is the time taken for the concentration to fall by half. [[K6 s. 444]]'}
  ]
};

(() => {
  const nav = [['temel','Numbers'],['log','Logarithms and pH'],['fonk','Functions'],['ucgen','Right-angled triangle'],['dalga','Radians and phase'],['kalk','Derivative and integral'],['araba','Speed and distance'],['solunum','Flow and volume'],['buyume','Exponential growth'],['azalma','Exponential decay'],['p1','Part I'],['p2','Part II'],['ozet','Summary']];
  const figure = (name,title,foot) => `<div class="viz"><div class="viz-head"><h3>${title}</h3></div><div data-viz="fk27_${name}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${foot}</p></div>`;
  SAYFALAR['dersler/fizik/27'] = {
    grup:'dersler', eyebrow:'Physics · Chapter 27', baslik:'Basic mathematical concepts: functions, calculus, exponential growth and decay',
    lede:'The height, gradient and area under the flow curve on a ventilator answer three separate questions. [[K6 s. 439]]',
    html:`<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id,ad])=>`<button type="button" data-scroll="fk27-${id}">${ad}</button>`).join('')}</nav>
<div class="fk27-ders">
<section class="wrap blk ders-sec" id="fk27-temel">
<h2>How should a number be written?</h2>
<p class="intro">The same quantity can be expressed as a fraction, in decimal notation or with powers of ten. [[K6 s. 426–428]]</p>
${figure('kesir','Where does one third fall on the number line?','Zoom in on the highlighted tenth of the interval in the next row. [[K6 s. 426–428]]')}
<h3>From fractions to significant figures</h3>
<ul><li><b>Fraction.</b> The denominator shows how many equal parts the whole is divided into; the numerator shows how many of these parts are taken. [[K6 s. 426–428]] For example, 12.5% = 0.125 = 1/8. [[K6 s. 426]]</li>
<li><b>Recurring decimal.</b> When the same digit repeats endlessly, we can place a dot over the digit: 1/3 = 0.3̇. [[K6 s. 428]]</li>
<li><b>Irrational number.</b> It cannot be expressed as a fraction of two integers and its decimal expansion never ends. [[K6 s. 428]] In calculations we round to the number of figures we will use: √2 ≈ 1.414. [[K6 s. 428]]</li>
<li><b>Rounding.</b> The number of decimal places refers to the digits after the decimal point, whereas the number of significant figures counts the significant digits on both sides of the decimal point. [[K6 s. 426]] For example, to four significant figures 2.4936 → 2.494 and 24.9357 → 24.94. [[K6 s. 426]]</li></ul>
<p>In the figure, the step from one part to two parts is the operation 1/3 + 1/3 = 2/3. [[K6 s. 426–428]] Because the number of equal parts into which the whole is divided does not change, the denominator stays the same when adding. [[K6 s. 426–428]] When adding or subtracting fractions with different denominators, first express them in parts of the same size. [[K6 s. 426–428]]</p>
<div class="fk27-hesap"><b>Two ways to round the same number</b><p>If you round the value 1.414 given for √2 to two decimal places, you get 1.41; if you round it to two significant figures, you get 1.4. [[K6 s. 426–428]] In the first operation two digits are kept to the right of the decimal point; in the second, two digits in total are kept starting from the first significant digit on the left. [[K6 s. 426–428]]</p></div>
<h3>Algebraic shorthand</h3>
<p>When unknown quantities are shown with letters such as <i>x</i> and <i>y</i> or with Greek letters, the same law can be written for changing values. [[K6 s. 426]] Voltage <i>V</i>, current <i>I</i> and temperature <i>T</i> are variables, whereas the speed of light <i>c</i> and the gravitational constant <i>G</i> are constants. [[K6 s. 427]] The symbols of both types are written in italics. [[K6 s. 427]]</p>
<ul><li>To avoid confusing the multiplication sign with the unknown <i>x</i>, <i>ab</i> or <i>a</i>·<i>b</i> can be written instead of <i>a</i> × <i>b</i>. [[K6 s. 427]]</li>
<li>Multiplication and division come before addition and subtraction. [[K6 s. 427]] For example, in the expression <i>a</i> + <i>bc</i> the product is calculated first, whereas in (<i>a</i> + <i>b</i>)<i>c</i> the sum in brackets is calculated first. [[K6 s. 427]]</li>
<li>The plus sign in front of a positive number is usually omitted, whereas a negative number carries a minus sign. [[K6 s. 427]] The product of two negative factors is positive; the product of one positive and one negative factor is negative. [[K6 s. 427]]</li></ul>
<div class="fk27-hesap"><b>Scientific notation</b><p>In the form <i>a</i> × 10<sup><i>b</i></sup>, <i>a</i> is the coefficient and <i>b</i> is the exponent of 10. [[K6 s. 428]] The coefficient is usually chosen between 1 and 10 and rounded to three, at most four, significant figures. [[K6 s. 428]]</p><p>If a positive number is smaller than 1, the exponent is negative in this notation. [[K6 s. 428–429]] For example, 4 750 000 = 4.75 × 10⁶ and 0.000028 = 2.8 × 10<sup>−5</sup>. [[K6 s. 428]] 10⁶ is a million, 10³ a thousand, 10⁰ = 1, 10<sup>−1</sup> = 0.1 and 10<sup>−2</sup> = 0.01. [[K6 s. 429]]</p></div>
</section>
<section class="wrap blk ders-sec" id="fk27-log">
<h2>Logarithms and the pH scale</h2>
<p class="intro">A logarithm answers the question "To what power must the base be raised to obtain this number?" [[K6 s. 429]]</p>
${figure('ph','What changes when pH falls from 7.4 to 7.1?','Choose a point from the table and compare it with the pH 7.4 reference. [[K6 s. 430]]')}
<p>If <i>b</i><sup><i>y</i></sup> = <i>x</i>, then log<sub><i>b</i></sub>(<i>x</i>) = <i>y</i>. [[K6 s. 429]] Two common bases are 10 and Euler's number <i>e</i>: "log" usually denotes base 10 and "ln" the natural logarithm. [[K6 s. 429]] For example, log 100 000 = 5, log 236 = 2.373 (10<sup>2.373</sup> = 236) and ln 7.839 = 2 (<i>e</i>² = 7.839). [[K6 s. 429]]</p>
<p>You can check by substituting the base and the result: log<sub>10</sub>(1) = 0 because 10⁰ = 1; ln(<i>e</i>) = 1 because <i>e</i>¹ = <i>e</i>. [[K6 s. 428–429]]</p>
<div class="note plain"><b>Atlas note.</b> The book gives <i>e</i> as 2.7818; the correct approximate value is 2.71828. [[K6 s. 429]]</div>
<p>Logarithms make calculations with large numbers easier. [[K6 s. 429–430]] Before pocket calculators, logarithm tables or the slide rule were used for multiplication and division. [[K6 s. 429–430]] In the Apollo era, NASA engineers and mission control teams also used slide rules. [[K6 s. 429–430]]</p>
<ul><li>Logarithm of a product: log(<i>ab</i>) = log <i>a</i> + log <i>b</i>. [[K6 s. 429–430]]</li>
<li>Logarithm of a quotient: log(<i>a</i>/<i>b</i>) = log <i>a</i> − log <i>b</i>. [[K6 s. 429–430]]</li>
<li>Logarithm of a power: log(<i>a</i><sup><i>n</i></sup>) = <i>n</i> log <i>a</i>; these rules also hold for natural logarithms with the same base. [[K6 s. 429–430]]</li></ul>
<div class="fk27-hesap"><b>Multiplying with logarithms</b><p>Write the values 100 and 1 000 in the table as powers of ten: 10² × 10³ = 10⁵. [[K6 s. 428–430]] When doing the same calculation with logarithms, you add 2 and 3, then raise the base to this sum. [[K6 s. 429–430]] In division, for 1 000/100 the difference of the exponents is 3 − 2 = 1, so the result is 10¹. [[K6 s. 429–430]]</p></div>
<p>Because the hydrogen ion concentration spans a wide range, pH is shown on a logarithmic scale: pH = −log<sub>10</sub>[H⁺] (the numerical value of the concentration in mol/L). [[K6 s. 430]] When interpreting a difference in pH, we therefore look at the ratio of the concentrations. [[K6 s. 430]]</p>
<table class="tbl"><thead><tr><th>pH</th><th>[H⁺] (nmol/L)</th></tr></thead><tbody>${[['3','1 000 000'],['6','1 000'],['7','100'],['7,1','80'],['7,4','40'],['7,7','20'],['8','10'],['9','1']].map(([p,h])=>`<tr><td>${p}</td><td>${h} [[K6 s. 430]]</td></tr>`).join('')}</tbody></table>
<p>Reading the table from top to bottom, you can see that going from pH 6 to 7 the concentration falls from 1 000 to 100 nmol/L. [[K6 s. 430]] The same one-unit step from pH 8 to 9 reduces the concentration from 10 to 1 nmol/L. [[K6 s. 430]] In the two steps the absolute differences in concentration are different, but the proportional decreases relative to the starting value are the same. [[K6 s. 430]]</p>
<div class="fk27-hesap"><b>Read the concentration ratio</b><p>For pH 7.1 and 7.4, divide the rounded values: 80/40 = 2. [[K6 s. 430]] Although the pH difference is only 0.3, the solution with the lower pH has about twice the H⁺ concentration. [[K6 s. 430]]</p></div>
</section>
<section class="wrap blk ders-sec" id="fk27-fonk">
<h2>Shape and gradient of a function</h2>
<p class="intro">A function links the value of one or more independent variables to a result: <i>y</i> = <i>f</i>(<i>x</i>); <i>y</i> is the dependent and <i>x</i> the independent variable. [[K6 s. 430–431]]</p>
${figure('egim','How does the gradient change as the two points approach each other?','The diagram compares two polynomials whose coefficients are set to one. [[K6 s. 431–432]]')}
<div class="fk27-hesap"><b>Compare equal steps</b><p>In the figure, for <i>x</i> = 0, 1 and 2 the outputs of the straight line <i>y</i> = <i>x</i> are 0, 1 and 2. [[K6 s. 431]] The same inputs give 0, 1 and 4 for the parabola <i>y</i> = <i>x</i>². [[K6 s. 432]] The second horizontal step is also one unit, but the corresponding vertical change on the parabola has risen to three units. [[K6 s. 431–432]]</p></div>
<ul><li><b>One input.</b> The area of a circle <i>A</i> = π<i>r</i>² depends only on the radius; if the radius doubles, the area increases fourfold. [[K6 s. 431]]</li>
<li><b>Two inputs.</b> Body mass index is mass (kg) divided by the square of height (m); its unit is kg/m². [[K6 s. 431]]</li>
<li><b>Straight line.</b> In the equation <i>y</i> = <i>mx</i> + <i>c</i>, <i>c</i> is the value obtained when <i>x</i> is zero and <i>m</i> is the gradient Δ<i>y</i>/Δ<i>x</i>. [[K6 s. 431]] Wherever we take the same horizontal step along the line, the vertical change is the same. [[K6 s. 431]]</li>
<li><b>Polynomial.</b> In the expression <i>ax</i>² + <i>bx</i> + <i>c</i>, <i>a</i>, <i>b</i> and <i>c</i> are coefficients. [[K6 s. 432]] Higher-order polynomials also contain higher integer powers of <i>x</i>. [[K6 s. 432]] The degree is determined by the exponent of the highest non-zero term: a straight line is of first degree and a parabola of second degree. [[K6 s. 431–432]]</li></ul></section>
<section class="wrap blk ders-sec" id="fk27-ucgen">
<h2>Which side in a right-angled triangle?</h2>
<p class="intro">Trigonometry, systematised in ancient Greece, relates side lengths to angles; it is used in mechanics, waves and simple harmonic motion. [[K6 s. 432]]</p>
${figure('ucgen','Follow the areas of the three squares as the angle changes','The hypotenuse is the longest side, opposite 90°. [[K6 s. 432]]')}
<p>First choose the angle θ: the opposite side lies across from it, whereas the adjacent side forms this angle together with the hypotenuse. [[K6 s. 432–433]] If you enlarge the triangle while keeping the same angle, the ratios of the sides do not change. [[K6 s. 433]]</p>
<table class="tbl"><thead><tr><th>Function</th><th>Ratio of sides</th></tr></thead><tbody><tr><td>sin θ</td><td>Opposite / hypotenuse [[K6 s. 433]]</td></tr><tr><td>cos θ</td><td>Adjacent / hypotenuse [[K6 s. 433]]</td></tr><tr><td>tan θ</td><td>Opposite / adjacent [[K6 s. 433]]</td></tr></tbody></table>
<p>The names adjacent and opposite depend on the chosen angle. [[K6 s. 432–433]] If you look at the other acute angle instead of θ in the figure, the opposite and adjacent sides swap places and the hypotenuse stays the same. [[K6 s. 432–433]] The sine of one angle is therefore equal to the cosine of the other acute angle. [[K6 s. 433]]</p>
<p><b>SOH–CAH–TOA</b> combines the initial letters of sine–opposite–hypotenuse, cosine–adjacent–hypotenuse and tangent–opposite–adjacent respectively. [[K6 s. 433]] According to Pythagoras' theorem, the square of the hypotenuse is the sum of the squares of the two other sides. [[K6 s. 433]] If you divide each term by the square of the hypotenuse, you obtain sin²θ + cos²θ = 1. [[K6 s. 433–435]]</p></section>
<section class="wrap blk ders-sec" id="fk27-dalga">
<h2>From circle to wave: radians and phase</h2>
<p class="intro">Expressing the angle travelled around a circle in radians makes circle and wave calculations easier. [[K6 s. 434]]</p>
${figure('dalga','From circular motion to sine and cosine','The vertical projection on the circle gives the sine, the horizontal projection the cosine. There is a quarter cycle between the peaks. [[K6 s. 434–435]]')}
<p>The ratio of circumference to diameter is π = 3.14159265359 (12 significant figures); π cannot be written as a ratio of two integers. [[K6 s. 433–434]] For radius <i>r</i>, the circumference is 2π<i>r</i> and the area is π<i>r</i>². [[K6 s. 431]] [[K6 s. 433–434]]</p>
<p>One radian is the angle at the centre subtended by an arc equal in length to the radius; to three significant figures it is 57.3°. [[K6 s. 434]] A full turn is 2π radians (360°), a half turn π radians (180°) and a quarter turn π/2 radians (90°). [[K6 s. 434–435]] Although radian values are often not whole numbers, angles in graphs of waves, circular motion and phase are given in this unit. [[K6 s. 434]]</p>
<p>Waves travelling through space can be described by the sine function. [[K6 s. 432]] The peak of the cosine comes π/2 radians before that of the sine: cos θ = sin(θ + π/2). [[K6 s. 434–435]] For two independent angles, the addition formulae simplify more complicated expressions. [[K6 s. 435]]</p>
<div class="fk27-hesap"><b>Read the phase from the graph</b><p>First set the slider to zero, then to π/2. [[K6 s. 434–435]] In the first position the sine is zero and the cosine is one; in the second position the sine is one and the cosine is zero. [[K6 s. 434–435]] You can thus read directly how far along the horizontal axis the sine must travel to reach the starting value of the cosine. [[K6 s. 434–435]]</p></div>
<ul><li>sin²θ + cos²θ = 1; tan θ = sin θ/cos θ; sin 2θ = 2 sin θ cos θ; cos 2θ = cos²θ − sin²θ. [[K6 s. 435]]</li><li>sin(α ± β) = sin α cos β ± cos α sin β. [[K6 s. 435]]</li><li>cos(α ± β) = cos α cos β ∓ sin α sin β. [[K6 s. 435]]</li></ul>
<div class="note plain"><b>Atlas note.</b> In the expansion of cos(θ ± φ) the book writes ± for the second term; the correct sign is ∓. [[K6 s. 435]]</div></section>
<section class="wrap blk ders-sec" id="fk27-kalk">
<h2>Calculus: gradient at a point, area over an interval</h2>
<p class="intro">The derivative gives the instantaneous rate of change of one quantity with respect to another, and the definite integral gives the signed area accumulated under a curve between two limits. [[K6 s. 435–437]]</p>
${figure('integral','How does the area estimate change as the slices get thinner?','Choose the left endpoint, the midpoint or the right endpoint. Compare the area estimates as you increase the number of slices. [[K6 s. 437]]')}
<p>The need to explain moving systems such as a falling apple or the Moon orbiting the Earth led Newton to the calculus of infinitely small changes. [[K6 s. 435]] Newton and the German philosopher and mathematician Leibniz disputed priority in calculus; the differential notation used today is Leibniz's. [[K6 s. 435]]</p>
<h3>From the gradient of a secant to the gradient of a tangent</h3>
<p>When we divide the vertical difference between two points by the horizontal difference, we find the average gradient Δ<i>y</i>/Δ<i>x</i>. [[K6 s. 436]] As the points on the curve are brought closer together, both Δ<i>x</i> and Δ<i>y</i> become smaller; the limit of their ratio is the gradient of the tangent at that point. [[K6 s. 436]] This derivative is written <i>dy</i>/<i>dx</i> or <i>f</i>′(<i>x</i>). [[K6 s. 436]]</p>
<ul><li><b>Power rule.</b> The derivative of the term <i>ax</i><sup><i>n</i></sup> is <i>anx</i><sup><i>n</i>−1</sup>. [[K6 s. 436]] The old exponent is multiplied by the coefficient and the exponent decreases by one. [[K6 s. 436]]</li>
<li><b>Polynomial.</b> For <i>ax</i>² + <i>bx</i> + <i>c</i> the result is 2<i>ax</i> + <i>b</i>; in the linear term <i>x</i>⁰ = 1, and the derivative of a constant is zero. [[K6 s. 432]] [[K6 s. 436]] The book's examples: <i>d</i>(<i>x</i>² + 3)/<i>dx</i> = 2<i>x</i>, <i>d</i>(2<i>x</i>³ + 7<i>x</i>)/<i>dx</i> = 6<i>x</i>² + 7. [[K6 s. 436]]</li>
<li><b>Other derivatives.</b> When the angle is given in radians, the derivative of sin <i>x</i> is cos <i>x</i> and the derivative of cos <i>x</i> is −sin <i>x</i>. [[K6 s. 437]] <i>e</i><sup><i>x</i></sup> is its own derivative; the derivative of ln <i>x</i> is 1/<i>x</i>. [[K6 s. 437]]</li></ul>
<div class="fk27-hesap"><b>Distinguish average change from instantaneous change</b><p>On the curve <i>y</i> = <i>x</i>², the average gradient between 1 and 2 is (4 − 1)/(2 − 1) = 3. [[K6 s. 432]] [[K6 s. 436]] However, since the derivative is 2<i>x</i>, the gradient of the tangent at the start of the same interval is 2 and at the end it is 4. [[K6 s. 436]]</p></div>
<h3>Calculate the accumulated area</h3>
<p>The area of a thin slice of width <i>dx</i> and height <i>f</i>(<i>x</i>) is <i>f</i>(<i>x</i>) <i>dx</i>. [[K6 s. 437]] As the slices become infinitely thin, the sum of their areas tends to the integral ∫ <i>f</i>(<i>x</i>) <i>dx</i>. [[K6 s. 437]]</p>
<p>When a single slice is chosen in the figure, the midpoint is <i>x</i> = ½; the height of the rectangle is (½)² and its width is 1, so the area estimate is ¼. [[K6 s. 436–437]] Making the slices thinner lets the sum reflect better how the height changes within each interval. [[K6 s. 437]]</p>
<p>Integration is the reverse of differentiation: if <i>F</i>′ = <i>f</i>, the indefinite integral is <i>F</i>(<i>x</i>) + <i>C</i>, where <i>C</i> is the constant of integration. [[K6 s. 437]] Apply the power rule in reverse: for <i>n</i> ≠ −1, ∫ <i>ax</i><sup><i>n</i></sup> <i>dx</i> = <i>ax</i><sup><i>n</i>+1</sup>/(<i>n</i> + 1) + <i>C</i>. [[K6 s. 436–437]] The integral of a constant <i>a</i> is therefore <i>ax</i> + <i>C</i>. [[K6 s. 437]]</p>
<div class="fk27-hesap"><b>Area between two limits</b><p>∫<sub>x₁</sub><sup>x₂</sup> <i>f</i>(<i>x</i>) <i>dx</i> = <i>F</i>(<i>x</i>₂) − <i>F</i>(<i>x</i>₁); the constant <i>C</i> cancels when the difference is taken. [[K6 s. 437–438]] For <i>x</i>² in the figure, the area from 0 to 1 is [<i>x</i>³/3]₀¹ = 1/3. [[K6 s. 436–437]]</p></div></section>
<section class="wrap blk ders-sec" id="fk27-araba">
<h2>Worked example: from speed to acceleration and distance</h2>
<p class="intro">A vehicle at rest on a straight road accelerates, keeps its top speed for a while, then brakes to a stop. [[K6 s. 438]]</p>
${figure('araba','In which phase does the vehicle cover the most distance?','In the diagram, the duration of each phase is scaled to one unit and the maximum speed to one unit. [[K6 s. 438]]')}
<div class="fk27-hesap"><b>Divide the graph into three parts</b>
<p>The derivative of velocity with respect to time is acceleration: <i>a</i> = <i>dv</i>/<i>dt</i>. [[K6 s. 438]] Because the first line rises, acceleration is positive; in the horizontal section it is zero and during braking it is negative. [[K6 s. 438]]</p>
<p>The distance covered between <i>t</i>₁ and <i>t</i>₂ is the time integral of speed. [[K6 s. 438]] In the figure, add the rectangular area of the constant-speed phase to the triangular areas of acceleration and braking: distance = <i>v</i><sub>max</sub> × (acceleration time/2 + constant-speed time + braking time/2). [[K6 s. 438]]</p>
<p>In the relative units of the diagram, the total distance is ½ + 1 + ½ = 2; in the horizontal section the vehicle keeps covering distance even though acceleration is zero. [[K6 s. 438]]</p></div></section>
<section class="wrap blk ders-sec" id="fk27-solunum">
<h2>Clinical measurement: tidal volume from the flow curve</h2>
<p class="intro">To find the volume change between two moments in the ventilation cycle, add up the flow over time in that interval. [[K6 s. 439]]</p>
${figure('solunum','Follow the signed area through the breath','The sine wave illustrates a flow pattern on relative scales. It does not show the measurements from the figure in the book. [[K6 s. 434]] [[K6 s. 439]]')}
<ul><li><b>Height.</b> The vertical value at the chosen moment is the flow <i>Q</i>; flow is the derivative of volume with respect to time: <i>Q</i> = <i>dV</i>/<i>dt</i>. [[K6 s. 439]]</li>
<li><b>Gradient.</b> At the start of inspiration the gradient is positive because flow is increasing; after the peak the flow, while still in the inspiratory direction, slows down and the gradient turns negative. [[K6 s. 439]]</li>
<li><b>Area.</b> From the start to the phase transition, ∫ <i>Q dt</i> gives the inspiratory volume; from the transition to the end, the magnitude of the area below zero is the expiratory volume. [[K6 s. 439]] By dividing the curve into thin rectangles, these volumes can also be calculated for non-linear flows. [[K6 s. 437]] [[K6 s. 439]]</li></ul>
<div class="fk27-hesap"><b>Interpret peak inspiratory flow</b><p>At the flow peak the tangent is horizontal; at this moment the rate of change of flow with respect to time is zero. [[K6 s. 435–436]] [[K6 s. 439]] The flow itself, however, is positive, and the thin time slice just to the right of the peak still adds a positive area to the total inspiratory volume. [[K6 s. 437]] [[K6 s. 439]]</p></div>
<p>In the book's example the magnitudes of the inspiratory and expiratory areas are approximately equal; the volumes taken in and given out are therefore close to each other. [[K6 s. 439]]</p></section>
<section class="wrap blk ders-sec" id="fk27-buyume">
<h2>Exponential growth: increase depends on the current amount</h2>
<p class="intro">In exponential growth the amount added is proportional to the current amount; as the quantity grows, the amount added per unit time also grows. [[K6 s. 439–440]]</p>
${figure('faiz','On what amount is the interest calculated in the second year?','Compare the year-end balances. In the accumulation view, the height of each step is the interest added that year. [[K6 s. 442]]')}
<div class="fk27-hesap"><b>The chessboard</b><p>Put two coins on the first square and double the number on each square: 2, 4, 8, 16, 32, 64, 128… [[K6 s. 440]] Since the number of coins on the <i>n</i>th square is <i>x</i> = 2<sup><i>n</i></sup>, the 64th square alone holds about 1.8 × 10<sup>19</sup> coins. [[K6 s. 440–441]] If these coins, each 2 mm thick, were stacked on top of each other, the height would exceed half the distance to Alpha Centauri. [[K6 s. 441–442]]</p></div>
<p>Look at the number of coins added as you move one square along the board: going from two coins to four, two coins are added; going from four to eight, four coins are added. [[K6 s. 440]] The rate of increase relative to the previous square stays the same, while the absolute increase grows. [[K6 s. 440–441]] The general form is <i>x</i>(<i>t</i>) = <i>a</i>·<i>b</i><sup><i>t</i>/τ</sup>: <i>a</i> is the initial value, <i>b</i> the positive growth factor, <i>t</i> time, and τ the time taken for <i>x</i> to increase <i>b</i>-fold (the time constant). [[K6 s. 440]]</p>
<p>In simple interest, the yearly gain is calculated on the money first deposited; in compound interest, on the closing balance of the previous year. [[K6 s. 442]] For £100, yearly interest of 10% yields £10 in the first year with both methods. [[K6 s. 442]] In the second year the base for simple interest is still £100, whereas for compound interest it is £110. [[K6 s. 442]]</p>
<table class="tbl"><thead><tr><th>End of year</th><th>Simple interest (£)</th><th>Compound interest (£)</th></tr></thead><tbody>${[['0','100','100'],['1','110','110'],['2','120','121'],['3','130','133,10'],['4','140','146,41'],['5','150','161,05'],['10','200','259,37']].map(([y,a,b])=>`<tr><td>${y}</td><td>${a}</td><td>${b} [[K6 s. 442]]</td></tr>`).join('')}</tbody></table>
<p>With simple interest, the balance at the end of year <i>n</i> can be written as 100 + 10<i>n</i>. [[K6 s. 442]] With compound interest, the previous balance is multiplied by 1.10 each year; the balance at the same point is 100 × 1.10<sup><i>n</i></sup>. [[K6 s. 442]] The second year in the table shows this distinction: the first method gives 110 + 10 = £120, the second 110 × 1.10 = £121. [[K6 s. 442]]</p>
<div class="fk27-hesap"><b>Apply the same calculation to hourly bacterial growth</b><p>For 100 000 bacteria increasing by 10% every hour in a suitable medium, think of one hour instead of one year and 1 000 bacteria instead of each £1. [[K6 s. 442]] In the tenth year there is a difference of about £60 between the two balances; for the bacterial count we use the compound interest column. [[K6 s. 442]] After ten hours, 100 000 × 1.10<sup>10</sup> ≈ 260 000 bacteria are obtained. [[K6 s. 442]]</p></div></section>
<section class="wrap blk ders-sec" id="fk27-azalma">
<h2>Exponential decay: why fast first, then slow?</h2>
<p class="intro">In exponential decay, the same proportion of the remaining amount is lost in equal time intervals. [[K6 s. 443]]</p>
${figure('azalma','How do volume and flow rate change as the bath empties?','The bath shows the book\'s model in which flow rate is proportional to the remaining volume. In the graph, volume is scaled to the starting value. [[K6 s. 443–444]]')}
<p>In the book's bath model, as the water level falls, the column of water above the drain gets lower, the pressure drops and the outflow slows. [[K6 s. 442–443]] The outflow rate in the model is proportional to the remaining water volume. [[K6 s. 443]] The general form is <i>x</i>(<i>t</i>) = <i>a</i>·<i>e</i><sup>−<i>t</i>/τ</sup>: <i>a</i> is the initial value and τ is the time taken for <i>x</i> to fall by a factor of <i>e</i> (the time constant). [[K6 s. 443]]</p>
<div class="fk27-hesap"><b>First-order drug elimination</b><p>If the plasma concentration is <i>C</i>, the initial concentration <i>C</i>₀ and the elimination constant <i>k</i> (<i>k</i><sub>e</sub> in the book), then <i>C</i> = <i>C</i>₀ <i>e</i><sup>−<i>kt</i></sup>; the rate of decline is directly proportional to the plasma concentration. [[K6 s. 443–444]] At the start, when the concentration is high, the absolute fall is faster; as the concentration approaches zero, the curve flattens. [[K6 s. 443]]</p>
<p>On the slider, compare two successive half-lives: in the first the concentration falls from 100% of the starting value to 50%, in the second from 50% to 25%. [[K6 s. 443–444]] Although the two intervals are equal in duration, in terms of the starting concentration the loss is first 50, then 25 percentage points. [[K6 s. 443–444]]</p>
<p>The product <i>kt</i> in the exponent is dimensionless; if the unit of time changes, <i>k</i> is expressed as the inverse of the same unit of time. [[K6 s. 443–444]] Setting <i>t</i> = 0 makes the exponential factor 1; the equation returns the initial concentration. [[K6 s. 443]]</p>
<p>The half-life <i>t</i><sub>½</sub> is the time taken for the concentration to fall to 50% of its value at the start of the interval. [[K6 s. 444]] Writing <i>C</i>/<i>C</i>₀ = ½ gives <i>t</i><sub>½</sub> = ln(2)/<i>k</i>; as the elimination constant increases, the fall becomes faster and the half-life shorter. [[K6 s. 443–444]]</p></div></section>
<section class="wrap blk ders-sec" id="fk27-p1"><h2>Part I · Multiple true–false</h2><p>Evaluate each statement independently.</p>
<div class="viz"><div data-viz="mtf" data-q="fk27-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk27-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk27-3"></div></div></section>
<section class="wrap blk ders-sec" id="fk27-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><b>Opening question</b><p>You are shown a flow–time curve over one breath on a ventilator. How would you find the inspiratory volume? Can the gradient be negative while inspiration is still continuing?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>I identify the axes and the two limits: time is on the horizontal axis and flow on the vertical axis; I work between the start of inspiration and the transition to expiration. [[K6 s. 439]]</li><li>I integrate flow with respect to time over this interval; the area obtained is the inspiratory volume. [[K6 s. 439]]</li><li>Flow can decrease while still positive: gas is still entering, but the gradient is negative. [[K6 s. 439]]</li><li>I compare the absolute magnitude of the expiratory area with the inspiratory area; in the example the two volumes are approximately equal. [[K6 s. 439]]</li></ol>
<div class="note"><b>Draw.</b> On flow–time axes, shade the inspiratory and expiratory areas separately; draw one tangent before and one after peak inspiratory flow. [[K6 s. 439]]</div>
<h3>Additional questions</h3><ul><li>If you were given a volume–time graph, how would you find the instantaneous flow? [[K6 s. 439]]</li><li>Which two quantities do the same gradient and area operations give on a speed–time graph? [[K6 s. 438]]</li><li>Why do the tangents at the beginning and at the end differ during first-order elimination? [[K6 s. 443–444]]</li></ul></section>
<section class="wrap blk ders-sec" id="fk27-ozet"><h2>Summary</h2><ul class="ozet">
<li>A logarithm gives the exponent; a small difference in pH can correspond to a severalfold difference in H⁺ concentration. [[K6 s. 429–430]]</li>
<li>The phase difference between sine and cosine is a quarter turn, that is, π/2 radians. [[K6 s. 434–435]]</li>
<li>The derivative gives the instantaneous gradient and the definite integral gives the signed area between two limits; the integral of flow is the volume change. [[K6 s. 435–439]]</li>
<li>In exponential change the rate depends on the current amount; in first-order elimination the remaining concentration halves with each half-life. [[K6 s. 440]] [[K6 s. 443–444]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="27"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/fizik/26">← Nuclear physics, radiation and imaging</a><a href="#/dersler/fizik/28">Next: Physical quantities and SI units →</a></nav></section></div>`
  };
})();
