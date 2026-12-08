/* Fizyoloji Bölüm 29 · Kalp debisi ve ölçümü (K1 İngilizce baskı s. 121–130).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz29-1'] = {
  no: 1, kok: 'Regarding the determinants and regulation of cardiac output:', kagit: 'Paper A · physiology, Chapter 29', kaynak: '[[K1 s. 121–123]]',
  onermeler: [
    { t: 'The basal rate of the denervated heart is about 60–70/min.', d: false, n: 'False. The basal rate of the denervated heart is 100–120/min. The resting 60–70/min results from tonic vagal activity (acetylcholine, muscarinic M2 receptors) slowing the sinus node. [[K1 s. 122]]' },
    { t: 'The autonomic limb that is tonically active on the heart at rest is the parasympathetic system.', d: true, n: 'True. This is an exception within the autonomic nervous system: in other tissues it is the sympathetic system that is tonically active. At the start of exercise, vagal tone is withdrawn first. [[K1 s. 122]]' },
    { t: 'Under normal conditions, the factor that changes cardiac output most is stroke volume.', d: false, n: 'False. Heart rate can triple (from 60 to 180/min), whereas stroke volume increases by only about 50% (from 70 to 105 mL); so heart rate is the main factor. [[K1 s. 122]]' },
    { t: 'When afterload suddenly rises, stroke volume first falls; the increased left ventricular end-diastolic volume then gradually restores it to normal through the Starling mechanism.', d: true, n: 'True. Because less blood is ejected, the blood remaining in the ventricle at end-systole increases LVEDV after filling. In addition, the Anrep effect increases inotropy and reduces the fall. [[K1 s. 122–123]]' },
    { t: 'Resting cardiac output increases by up to 50% at term in pregnancy.', d: true, n: 'True. Output rises by about 25% after a meal and up to fivefold in exercise; in children it is greater than in adults when the proportionally larger body surface area is taken into account. [[K1 s. 122]]' },
  ],
};
VERI.sorular['fiz29-2'] = {
  no: 2, kok: 'Regarding the Bowditch effect, cardiac index and mean arterial pressure:', kagit: 'Paper A · physiology, Chapter 29', kaynak: '[[K1 s. 123–124]]',
  onermeler: [
    { t: 'In the Bowditch effect, tachycardia increases myocardial contractility through accumulation of Ca²⁺ inside the cell.', d: true, n: 'True. At high rates, systolic Ca²⁺ entry through L-type channels increases; the Na⁺/K⁺-ATPase cannot keep up with systolic Na⁺ entry; the rising cytosolic Na⁺ and Ca²⁺ prevent the Na⁺/Ca²⁺ exchanger from keeping Ca²⁺ low. [[K1 s. 123]]' },
    { t: 'As heart rate increases, the systolic interval shortens more than the diastolic interval.', d: false, n: 'False. The opposite is true: as cycle length shortens, the diastolic interval shortens more than the systolic interval. Above 150/min, diastolic filling time falls to about 0.15 s. [[K1 s. 122–123]]' },
    { t: 'The normal resting cardiac index is 5–6 L min⁻¹ m⁻².', d: false, n: 'False. 5–6 L/min is the resting cardiac output of a 70-kg adult. The cardiac index (CO/BSA) is normally 3.0–3.5 L min⁻¹ m⁻². [[K1 s. 123]]' },
    { t: 'Increased blood viscosity in polycythaemia rubra vera lowers mean arterial pressure at the same cardiac output.', d: false, n: 'False. Increased viscosity raises SVR and therefore MAP at the same output; patients with polycythaemia rubra vera or paraproteinaemia are often hypertensive for this reason. [[K1 s. 123]]' },
    { t: 'In severe aortic stenosis, the fall in SVR produced by central neuraxial block cannot be offset by an increase in cardiac output, so MAP falls sharply.', d: true, n: 'True. If the valve area is below 1.0 cm², cardiac output is effectively fixed. The same mechanism causes exertional syncope when SVR falls during exercise. [[K1 s. 124]]' },
  ],
};
VERI.sorular['fiz29-3'] = {
  no: 3, kok: 'Regarding methods of measuring cardiac output:', kagit: 'Paper A · physiology, Chapter 29', kaynak: '[[K1 s. 125–129]]',
  onermeler: [
    { t: 'In the thermodilution curve, as in dye dilution, a second recirculation peak is seen.', d: false, n: 'False. One advantage of thermodilution is the absence of the recirculation peak, the main source of error in dye dilution. No blood sampling is needed either. [[K1 s. 126]]' },
    { t: 'According to the Stewart–Hamilton equation, for the same amount of indicator, the smaller the area under the concentration–time curve, the greater the calculated cardiac output.', d: true, n: 'True. CO = amount of indicator / area under the curve. A high output dilutes the indicator in more blood and in a shorter time. [[K1 s. 125]]' },
    { t: 'PiCCO is calibrated by transpulmonary thermodilution; heat dissipation as the cold injectate passes through the lungs introduces a source of error compared with PAC thermodilution.', d: true, n: 'True. Cold saline is given through a central catheter, and the temperature change is measured by a thermistor-tipped catheter in the femoral, brachial or axillary artery. Calibration of LiDCO with lithium avoids this error due to heat dissipation. [[K1 s. 127–128]]' },
    { t: 'In a patient with a stroke volume variation of 15% or more, cardiac output is likely to increase with fluid administration.', d: true, n: 'True. SVV is the difference between the largest and smallest stroke volume in one respiratory cycle; if it is below 10%, a response to additional fluid is unlikely. [[K1 s. 127]]' },
    { t: 'A low corrected flow time (FTc) on oesophageal Doppler suggests hypovolaemia or increased afterload.', d: true, n: 'True. FTc reflects preload and is normally 330–360 ms; a high FTc suggests vasodilatation. Cardiac output is calculated on the assumption that 70% of SV passes through the descending aorta. [[K1 s. 128–129]]' },
  ],
};

const D29_NAV = [
  ['d29-belirleyen', 'Determinants'], ['d29-hiz', 'Heart rate'], ['d29-sv', 'Stroke volume'], ['d29-bowditch', 'Bowditch effect'],
  ['d29-indeks', 'Index and MAP'], ['d29-as', 'Aortic stenosis'], ['d29-siniflama', 'Measurement methods'], ['d29-fick', 'Fick principle'],
  ['d29-dilusyon', 'Dilution'], ['d29-kontur', 'Pulse contour'], ['d29-doppler', 'Doppler and TOE'],
  ['d29-p1', 'Part I'], ['d29-p2', 'Part II'], ['d29-ozet', 'Summary'],
];

SAYFALAR['dersler/fizyoloji/29'] = {
  grup: 'dersler', eyebrow: 'Physiology · Part 3 · Cardiovascular physiology · Chapter 29', baslik: 'Cardiac output and its measurement',
  lede: 'Cardiac output is the product of heart rate and stroke volume; stroke volume is determined by preload, contractility and afterload. Measuring flow is harder than measuring pressure, and every measurement method has its own limitations. [[K1 s. 121, 124]]',
  html: `
<nav class="wrap ders-nav" aria-label="In this chapter">${D29_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d29-belirleyen">
  <h2>What determines cardiac output?</h2>
  <p class="intro">Cardiac output (CO) is the volume of blood ejected by the left or right ventricle in one minute; it depends directly on two things: heart rate (HR) and stroke volume (SV). [[K1 s. 121]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The factors that make up cardiac output</h3></div>
    <div data-viz="f29_belirleyen"></div>
    <p class="viz-cap" aria-live="polite"><b>Rest.</b> SV 70 mL × HR 75/min = CO 5.25 L/min. Adjust the sliders or select one of the three determinants of stroke volume to see its definition and clinical surrogate measure. [[K1 s. 121]]</p>
    <p class="viz-foot">In maximal exercise CO can increase fivefold; in elite athletes peak CO can reach 40 L/min [[K1 s. 121]]. The slider ranges are examples.</p>
  </div>
  <div class="cols cols-3" style="margin-top:16px">
    <div class="card"><span class="tag">Preload</span><p style="margin-top:8px">The intraluminal pressure that stretches the ventricle to its end-diastolic dimensions; it is related to the diastolic length of the myocyte. According to Starling's law, the force of contraction depends on the resting fibre length: as preload increases, SV increases (Chapter 30). Sarcomere length cannot be measured in vivo; LVEDV (echocardiography) or, more often, LVEDP is used instead. Central venous pressure reflects right ventricular preload because it affects RVEDV, and pulmonary capillary wedge pressure reflects left ventricular preload because it affects LVEDV. [[K1 s. 121]]</p></div>
    <div class="card"><span class="tag">Contractility</span><p style="margin-top:8px">The ability of the myocyte to generate mechanical power at a given preload and afterload. Factors that increase it are positively inotropic, and those that decrease it are negatively inotropic. It is difficult to measure directly; one index is the rate of pressure rise during isovolumetric contraction (the slope, dP/dt; Chapter 28). [[K1 s. 121]]</p></div>
    <div class="card"><span class="tag">Afterload</span><p style="margin-top:8px">The tension that develops in the left ventricular wall during ejection; it reflects the force opposing myocyte shortening. As it increases, the speed and amount of sarcomere shortening decrease and SV falls. It cannot be measured in vivo: MAP and systemic vascular resistance (SVR) are used for the left ventricle, and pulmonary vascular resistance for the right ventricle. [[K1 s. 121]]</p></div>
  </div>
  <p style="margin-top:12px">The relationship between EDV and EDP depends on ventricular compliance and varies from patient to patient; pressure is therefore only an indirect indicator of volume. [[K1 s. 121]]</p>
</section>

<section class="wrap blk ders-sec" id="d29-hiz">
  <h2>How the body adjusts output: heart rate</h2>
  <p class="intro">Cardiac output changes according to demand, and normally it is heart rate that changes it most: HR can triple (from 60 to 180/min), whereas SV increases by only about 50% (from 70 to 105 mL). [[K1 s. 122]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>As rate rises, diastole shortens: output first increases, then falls</h3></div>
    <div data-viz="f29_hiz"></div>
    <p class="viz-cap" aria-live="polite"><b>Rest, 70/min.</b> The vagus tonically slows the sinus node. Increase the rate: output rises up to about 140/min; above 150/min diastole shortens to ~0.15 s, the ventricle cannot fill adequately, and SV and CO fall. [[K1 s. 122]]</p>
    <p class="viz-foot">Schematic model: the curve shows only the direction. Numbers from the book: 60–70, 100–120, 140 and 150/min, ~0.15 s [[K1 s. 122]]. In the model, systole shortens less than diastole [[K1 s. 123]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>HR is determined by the pacemaker activity of the sinoatrial (SA) node and regulated by the autonomic nervous system. The basal rate of the denervated heart is 100–120/min. At rest, it is the parasympathetic limb that is tonically active on the heart; this is an exception within the autonomic nervous system, because in other tissues it is the sympathetic system that is tonically active. Acetylcholine, continuously released from vagal endings, lowers the rate to 60–70/min through muscarinic M2 receptors. [[K1 s. 122]]</p>
    <p>At the start of exercise, vagal tone is withdrawn; noradrenaline is released from sympathetic endings and adrenaline from the adrenal medulla, and both increase HR through β1-adrenoceptors. Bradycardia reduces CO and tachycardia increases it, but only up to a certain rate. In very rapid rhythms such as ventricular tachycardia, the fall in output can cause myocardial ischaemia; ischaemia reduces contractility further and a vicious circle begins. [[K1 s. 122]]</p>
    <p>Physiological conditions that change output: in children, CO is greater than in adults when the proportionally larger body surface area (BSA) is taken into account; CO can rise up to fivefold during exercise and by about 25% after a meal. By term, resting CO can rise by up to 50%. Because the four determinants (HR, preload, contractility, afterload) rarely change in isolation, regulation is complex. [[K1 s. 122]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d29-sv">
  <h2>The three factors that regulate stroke volume</h2>
  <p class="intro">Preload is determined by venous return, afterload by SVR, and contractility by four factors; the heart compensates for a sudden rise in afterload with two intrinsic mechanisms. [[K1 s. 122–123]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>When afterload suddenly rises: beat-by-beat stroke volume</h3></div>
    <div data-viz="f29_artyuk"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Baseline.</b> The ventricle fills to the same volume in every diastole and ejects 70 mL. Press the "Increase afterload" button and watch the beats. [[K1 s. 121–123]]</p>
    <p class="viz-foot">Schematic model: SV 70 mL is from the book [[K1 s. 121]]; EDV, ESV and the number of beats are representative. With the Anrep effect on, SV falls less [[K1 s. 123]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Preload.</b> Starling's law exactly equalises right and left ventricular outputs. The main factor determining the preload of both ventricles is therefore venous return to the right ventricle, which determines RVEDV (venous return is covered in Chapter 37). [[K1 s. 122]]</p>
    <p><b>Afterload</b> depends on SVR. When it rises, less blood is ejected with each beat, and the blood remaining in the ventricle at end-systole increases LVEDV after filling; Starling's law raises SV again. A rise in afterload also increases inotropy by itself (the <b>Anrep effect</b>); SV therefore falls less than would be expected from the Frank–Starling mechanism alone. [[K1 s. 122–123]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>What affects contractility</th><th>How</th></tr></thead>
      <tbody>
        <tr><td><b>Sympathetic system</b></td><td>Noradrenaline from cardiac sympathetic neurones (and, to a lesser extent, circulating noradrenaline and adrenaline) increases it through β1-adrenoceptors. [[K1 s. 122]]</td></tr>
        <tr><td><b>Tachycardia</b></td><td>Intrinsic contractility increases at high rates: the Bowditch effect (below). [[K1 s. 122]]</td></tr>
        <tr><td><b>Drugs</b></td><td>Positive inotropes: dobutamine, isoprenaline, glucagon, enoximone, digoxin. Negative inotropes: β-blockers, Ca²⁺ channel blockers, anaesthetic agents. [[K1 s. 122]]</td></tr>
        <tr><td><b>Diseases</b></td><td>Reduce it: sepsis, myocarditis, ischaemic heart disease, electrolyte and acid–base disorders. [[K1 s. 122]]</td></tr>
      </tbody>
    </table>
  </div>
  <p style="margin-top:12px">The price of positive inotropy is the increased O₂ requirement of the myocardium: at some point O₂ delivery is insufficient and ischaemia develops. This is particularly likely in coronary artery disease, where atherosclerosis limits coronary flow; the ischaemic myocardium cannot contract well and SV falls. [[K1 s. 122]]</p>
</section>

<section class="wrap blk ders-sec" id="d29-bowditch">
  <h2>The Bowditch effect: how does rate increase contractility?</h2>
  <p class="intro">The Bowditch effect (Treppe, or staircase effect) is an intrinsic autoregulatory phenomenon in which tachycardia increases myocardial contractility; its mechanism is thought to be accumulation of Ca²⁺ inside the cell. [[K1 s. 123]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Na⁺ and Ca²⁺ accumulation as heart rate rises, step by step</h3></div>
    <div data-viz="f29_bowditch"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Rate rises.</b> Each cycle shortens; the diastolic interval shortens more than the systolic interval. The time available for ions to be removed from the cell decreases. [[K1 s. 123]]</p>
    <p class="viz-foot">Schematic myocyte; ion amounts and force steps are representative. The book presents this as a proposed mechanism [[K1 s. 123]].</p>
  </div>
  <p style="margin-top:16px">The same pathway explains the positive inotropic effect of digoxin: when the Na⁺/K⁺-ATPase is blocked, intracellular Na⁺ rises and Ca²⁺ accumulates. [[K1 s. 123]]</p>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> The book mentions only the Na⁺/Ca²⁺ exchanger as the structure keeping cytosolic Ca²⁺ low in diastole. In human myocardium, SERCA pumps most of the Ca²⁺ back into the sarcoplasmic reticulum; the exchanger maintains the balance by removing the Ca²⁺ that enters the cell with each beat.</div>
</section>

<section class="wrap blk ders-sec" id="d29-indeks">
  <h2>Cardiac index and mean arterial pressure</h2>
  <p class="intro">To compare output independently of body size, we divide it by BSA; its relationship with pressure is set by the flow × resistance relationship. [[K1 s. 123]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Indices and MAP ≈ CO × SVR</h3></div>
    <div data-viz="f29_map"></div>
    <p class="viz-cap" aria-live="polite"><b>Adult, at rest.</b> CO 5.25 L/min ÷ BSA 1.6 m² = CI 3.3 L min⁻¹ m⁻²; SV 70 mL ÷ 1.6 m² = SVI 44 mL m⁻² beat⁻¹. At the same output, constrict the arterioles or increase viscosity: MAP rises. [[K1 s. 123]]</p>
    <p class="viz-foot">Model: MAP ≈ CO × SVR [[K1 s. 123]]; SVR varies in relative terms as viscosity / r⁴ (Hagen–Poiseuille [[K1 s. 89]]). BSA 1.6 m² and a starting MAP of 90 mmHg are example values; the normal ranges are from the book.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In a 70-kg adult, resting CO is taken as 5–6 L/min, but it varies with body size. The <b>cardiac index</b> (CI = CO / BSA) standardises this; the normal resting value is 3.0–3.5 L min⁻¹ m⁻². The <b>stroke volume index</b> (SVI = SV / BSA) follows the same logic; its normal value is 33–47 mL m⁻² beat⁻¹. [[K1 s. 123]]</p>
    <p>MAP is the mean arterial pressure over a single cardiac cycle. Darcy's law links pressure to flow (pressure = flow × resistance): MAP ≈ CO × SVR. This holds if right atrial pressure is considered very small compared with MAP, and it is a simplification: arterial and venous circulations should really be considered separately, because they generate pressure by different mechanisms. [[K1 s. 123]]</p>
    <p>SVR depends mainly on arteriolar radius and, to a much lesser extent, on blood viscosity. At the same CO, MAP is raised by vasoconstriction (e.g. catecholamine release) and increased viscosity (paraproteinaemia, polycythaemia rubra vera; these patients are often hypertensive), and lowered by vasodilatation (septic shock, general anaesthesia) and reduced viscosity. [[K1 s. 123]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d29-as">
  <h2>Clinical importance: aortic stenosis</h2>
  <p class="intro">In severe aortic stenosis, cardiac output is effectively fixed: if SVR falls, the increase in output needed to maintain MAP does not occur. [[K1 s. 124]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Left ventricular compensation as the valve narrows and its consequences</h3></div>
    <div data-viz="f29_as"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal valve, 3.0 cm².</b> Reduce the valve area: the left ventricle first maintains SV by hypertrophy, then pays the price. In severe stenosis, try exercise or central neuraxial block. [[K1 s. 124]]</p>
    <p class="viz-foot">Schematic. From the book: normal valve area 2.6–3.5 cm², severe stenosis &lt; 1.0 cm², atrial contribution up to 40% of LVEDV [[K1 s. 124]]. Intermediate values and wall thickness are representative.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Aortic stenosis is a degenerative disease of the aortic valve; its lifetime incidence is about 1%. The most common cause is fibrosis and calcification resulting from repeated mechanical stress on a previously normal trileaflet valve; it usually becomes symptomatic after the age of 70. In those with a congenital bicuspid valve, stenosis develops at a younger age. [[K1 s. 123–124]]</p>
    <p>As the valve area decreases, the left ventricle first develops compensatory hypertrophy; systolic function, and therefore SV and CO, are preserved. This pathological hypertrophy has two costs. First, compliance decreases: relaxation and diastolic filling are impaired, and atrial contraction becomes increasingly important (up to 40% of LVEDV); because atrial stretch increases, AF becomes more frequent and can have devastating consequences in these patients. Second, O₂ requirement increases: a higher ventricular pressure is needed to maintain SV, while the increased muscle mass and pressure reduce coronary flow. This mismatch explains the angina in patients with severe stenosis whose coronary arteries are often normal. [[K1 s. 124]]</p>
    <p>In severe stenosis (&lt; 1.0 cm²), exercise lowers SVR; normally the rise in CO maintains MAP, but here the rise does not occur, and MAP and cerebral blood flow fall: <b>exertional syncope</b>. In <b>central neuraxial block</b>, the fall in SVR caused by sympathetic blockade likewise cannot be offset by an increase in cardiac output, and MAP falls sharply. [[K1 s. 124]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d29-siniflama">
  <h2>Methods of measuring cardiac output: classification</h2>
  <p class="intro">Because CO reflects the flow of the whole circulation, it is one of the most important cardiovascular parameters, but measuring flow is much harder than measuring pressure. [[K1 s. 124]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Method map: how invasive, and where does it measure?</h3></div>
    <div data-viz="f29_yontem"></div>
    <p class="viz-cap" aria-live="polite">Touch a method: the catheter or probe it needs lights up on the body diagram, and its principle and its place on the page are given. [[K1 s. 124]]</p>
    <p class="viz-foot">Schematic classification: the three groups in the book and their sub-methods [[K1 s. 124, 127–129]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>In 1928 Adolf Jarisch complained that flow is much harder to measure than pressure, that this had led to an undue interest in the blood pressure manometer, and that most organs need flow rather than pressure; this is still true today. All the methods developed since then have limitations and sources of error; most are invasive and therefore restricted to intensive care and the operating theatre. [[K1 s. 124]]</p>
    <p>Clinical methods fall into three groups: <b>invasive</b> (pulmonary artery catheter [PAC], central or arterial catheter), <b>minimally invasive</b> (ultrasound techniques that exploit the proximity of the oesophagus to the heart and great vessels) and <b>non-invasive</b> (transthoracic Doppler echocardiography, transthoracic electrical bioimpedance, magnetic resonance imaging). Invasive methods are in turn divided into those based on the Fick principle and pulse contour analysis. [[K1 s. 124]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d29-fick">
  <h2>The Fick principle and the direct Fick method</h2>
  <p class="intro">According to the Fick principle, the rate at which an organ takes up or releases a substance equals the difference between the amounts of the substance entering and leaving the organ; the blood flow of the organ is this rate divided by the arteriovenous concentration difference. [[K1 s. 124]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cardiac output from the O₂ uptake of the lungs</h3></div>
    <div data-viz="f29_fick"></div>
    <p class="viz-cap" aria-live="polite"><b>Rest.</b> V̇O₂ 250 mL/min ÷ (0.20 − 0.15) mL O₂/mL blood = CO 5000 mL/min. Change V̇O₂ or the venous content: at the same O₂ uptake, the smaller the AV difference, the greater the output. [[K1 s. 125]]</p>
    <p class="viz-foot">The calculation uses the equation and example from the book [[K1 s. 125]]; the slider ranges are examples.</p>
  </div>
  <div class="card" style="margin:14px 0;text-align:center"><span class="tag gold">Basic equation</span><p style="margin-top:10px;font-size:21px"><b>Q = M / (A − V)</b></p><p class="small muted" style="margin-top:6px">Q is the blood flow of the organ per minute; M is the amount of substance added to or removed from the blood per minute (mol); A is the arterial and V the venous concentration. For O₂: CO = V̇O₂ / (CaO₂ − CvO₂). [[K1 s. 124–125]]</p></div>
  <div class="blk-body" style="margin-top:16px">
    <p>In the direct Fick method, the substance is O₂: all the output passes through the lungs (pulmonary flow = CO) and the lungs add O₂ to the blood. CaO₂ is obtained from a peripheral arterial blood gas (Chapter 8), and CvO₂ from a mixed venous sample taken from the PAC; the fibreoptic bundle in some PACs measures mixed venous Hb saturation (SvO₂) continuously. For V̇O₂, the patient breathes for 1 minute from a spirometer containing a known volume of 100% O₂ and a CO₂ absorber; the volume of O₂ remaining is used to calculate uptake by the lungs. [[K1 s. 125]]</p>
    <p>True mixed venous blood (from the PAC tip) contains blood from the superior and inferior venae cavae and the coronary sinus. A sample taken from the tip of a central catheter is often used as a surrogate but introduces error: it is mainly superior vena cava blood and may not fully reflect the venous blood of the lower body and heart. [[K1 s. 125]]</p>
    <p>The method is cumbersome and impractical in clinical practice; other methods based on the Fick principle were therefore developed. Direct Fick is nevertheless regarded as the physiological "gold standard" and has been used to validate thermodilution, but it cannot be applied in practice in an intensive care patient. [[K1 s. 125–126]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d29-dilusyon">
  <h2>Indicator dilution and thermodilution</h2>
  <p class="intro">A known amount of indicator is given and its concentration is recorded against time downstream; output is the amount of indicator divided by the area under the curve (the Stewart–Hamilton equation). [[K1 s. 125]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>The dilution curve: as output increases, the area decreases</h3></div>
    <div data-viz="f29_dilusyon"></div>
    <p class="viz-cap" aria-live="polite"><b>Dye dilution, CO 5 L/min.</b> The indicator is given into the pulmonary artery and sampled from a peripheral arterial catheter; after the first-pass peak, recirculation produces a second peak. Increase the output: the curve becomes shorter and lower, and the area decreases. [[K1 s. 125–126]]</p>
    <p class="viz-foot">Schematic curves; the 0–20 s time axis and the greatest fall of about −1 °C in thermodilution match the book's figures [[K1 s. 126]]. The inverse proportion between area and output comes from the Stewart–Hamilton equation [[K1 s. 125]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Dye dilution.</b> The indicator is given directly into the pulmonary artery (a PAC is required) and sampled continuously from a peripheral arterial catheter. The traditional indicator is indocyanine green, because of its low toxicity and short half-life; an alternative is lithium, measured with a lithium-sensitive electrode in the arterial catheter. The main problem is recirculation: indicator arriving a second time produces a second peak and makes accurate measurement of the area difficult. Logarithmic transformation of the concentration partly solves this: the area of the first curve is easier to measure. [[K1 s. 125]]</p>
    <p><b>Thermodilution.</b> It became the most widely used method after Swan and Ganz introduced, in 1970, the balloon-tipped, flow-directed PAC with a thermistor near its tip. When the balloon is inflated, the catheter is carried through the right atrium and right ventricle into the pulmonary artery; 10–15 mL of cold saline is injected through the most proximal lumen, in the right atrium; the thermistor records the temperature change of the pulmonary artery blood. [[K1 s. 125–126]]</p>
  </div>
  <div class="card" style="margin:14px 0;text-align:center"><span class="tag gold">Modified Stewart–Hamilton equation</span><p style="margin-top:10px;font-size:20px"><b>CO = V (T<sub>B</sub> − T<sub>I</sub>) K<sub>1</sub> K<sub>2</sub> / ∫<sub>0</sub><sup>∞</sup> T<sub>B</sub>(t) dt</b></p><p class="small muted" style="margin-top:6px">V is the injectate volume; T<sub>B</sub> is the initial blood and T<sub>I</sub> the initial injectate temperature; K<sub>1</sub> is the density constant and K<sub>2</sub> the computation constant; the denominator is the area under the blood temperature–time curve. In its simple form for dye: CO = amount of indicator / area under the concentration–time curve. [[K1 s. 125–126]]</p></div>
  <div class="blk-body">
    <p>Thermodilution became the gold standard against which other methods are compared; the reasons for its wide adoption: no blood sampling is needed; there is no recirculation peak; it can be used accurately with an intra-aortic balloon pump and in arrhythmias; and errors such as variability in injection rate are reduced by averaging 3–4 measurements. [[K1 s. 126]]</p>
    <p>The PAC has serious complications: arrhythmias, infection, tricuspid and pulmonary valve damage, and pulmonary artery rupture. The PAC-Man study of 2005, which examined PAC use in intensive care, showed no clear benefit or harm; since then PAC use has fallen markedly worldwide. Intensivists have moved to other (arguably less accurate) methods or abandoned output monitoring altogether. [[K1 s. 127]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> Severe tricuspid regurgitation and intracardiac shunts disturb the thermodilution measurement because they alter the path of the cold injectate.</div>
</section>

<section class="wrap blk ders-sec" id="d29-kontur">
  <h2>Pulse contour analysis</h2>
  <p class="intro">The shape of the arterial pressure waveform is related to SV and SVR (Chapter 35); each system uses its own proprietary algorithm to produce a continuous CO estimate from this waveform. [[K1 s. 127]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Output from the area of the waveform, fluid responsiveness from its variation with respiration</h3></div>
    <div data-viz="f29_kontur"></div>
    <p class="viz-cap" aria-live="polite"><b>SVV 8%.</b> The systolic area of the beats varies little with respiration: giving fluid is unlikely to increase CO. Reduce the circulating volume and watch SVV increase. [[K1 s. 127]]</p>
    <p class="viz-foot">Schematic waveform; only the principle "CO ∝ area × HR" is shown [[K1 s. 127]]. The thresholds (15%, 10%) are from the book; the percentage is calculated as the difference between the largest and smallest SV divided by the mean SV (atlas model).</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Besides CO, HR, SV, CI and stroke volume variation (SVV) are also measured or derived. As intrathoracic pressure changes, venous return, and therefore SV, varies within the respiratory cycle. SVV is the difference between the largest and smallest SV in one respiratory cycle and measures fluid responsiveness: if SVV is ≥ 15%, CO is likely to increase with fluid; if it is &lt; 10%, an increase is unlikely. [[K1 s. 127]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Atlas note.</b> SVV thresholds are valid in controlled mechanical ventilation, sinus rhythm and a closed chest; they are unreliable in spontaneous breathing and with low tidal volumes.</div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>System</th><th>Requirements and calibration</th><th>Caution</th></tr></thead>
      <tbody>
        <tr><td><b>PiCCO</b> (calibrated)</td><td>Standard central catheter + femoral, brachial or axillary arterial catheter with a thermistor. Calibrated by transpulmonary thermodilution: cold saline through the central catheter, temperature change in the arterial catheter. [[K1 s. 127]]</td><td>Heat dissipation as the cold injectate passes through the lungs introduces a source of error compared with PAC thermodilution. [[K1 s. 127]]</td></tr>
        <tr><td><b>LiDCO</b> (calibrated)</td><td>Standard arterial catheter only; the algorithm is not pulse contour but "pulse power analysis". Calibrated by lithium dilution: lithium chloride is given into a peripheral or central vein, and the fall in concentration in the artery is measured by the lithium electrode on the arterial line. Recalibration every 8 hours or after a major haemodynamic change. [[K1 s. 127–128]]</td><td>No error due to heat dissipation. It cannot be calibrated in patients receiving therapeutic lithium (e.g. bipolar disorder); frequent calibration (repeated lithium doses) impairs accuracy; muscle relaxants may cross-react with the electrode. [[K1 s. 128]]</td></tr>
        <tr><td><b>FloTrac/Vigileo</b> (not calibrated)</td><td>A special pressure sensor (FloTrac) connected to a standard arterial catheter, and the Vigileo monitor that analyses the waveform. [[K1 s. 128]]</td><td>It estimates the vascular compliance of the aorta from population data and the patient's age, height, sex and weight. [[K1 s. 128]]</td></tr>
        <tr><td><b>LiDCOrapid</b> (not calibrated)</td><td>The same pulse power algorithm as LiDCO. [[K1 s. 128]]</td><td>It uses nomograms based on demographic data. [[K1 s. 128]]</td></tr>
      </tbody>
    </table>
  </div>
  <p style="margin-top:12px">Pulse contour analysis generally correlates well with PAC thermodilution. An overdamped or underdamped arterial trace, arrhythmias, aortic regurgitation and an intra-aortic balloon pump can distort the estimate. [[K1 s. 128]]</p>
</section>

<section class="wrap blk ders-sec" id="d29-doppler">
  <h2>Minimally invasive methods: oesophageal Doppler and TOE</h2>
  <p class="intro">The heart and great vessels lie close to the oesophagus; this proximity allows CO to be estimated by ultrasound, and two methods are in common clinical use. [[K1 s. 128]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Aortic flow and left ventricular volume from the oesophagus</h3></div>
    <div data-viz="f29_doppler"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> Peak velocity 100 cm/s, FTc 350 ms. Stroke distance 15 cm × aortic cross-sectional area 3.3 cm² = 50 mL in the descending aorta; since this is 70% of SV, SV ≈ 70 mL. Select a condition. [[K1 s. 128–129]]</p>
    <p class="viz-foot">Schematic waveform; stroke distance, cross-sectional area and HR are example values. From the book: 45° angle, c = 1540 m/s, the 70% rule, the normal ranges for PV and FTc [[K1 s. 128–129]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Oesophageal Doppler (CardioQ).</b> A small ultrasound transducer at the tip of a flexible probe is advanced through the nose or mouth into the oesophagus, and its tip is brought right next to the descending thoracic aorta. The beam is directed at the aortic flow at an angle of 45° and is reflected from the passing erythrocytes; moving cells reflect sound at a different frequency (the Doppler principle). The Doppler equation gives velocity: V = F<sub>d</sub>c / (2F<sub>0</sub> cos θ); F<sub>0</sub> is the transmitted frequency, F<sub>d</sub> the frequency shift in the reflected sound, θ the angle between the beam and the blood flow (45°), and c the speed of ultrasound in tissue (1540 m/s). [[K1 s. 128]]</p>
    <p>Flow in the aorta is the product of velocity and aortic cross-sectional area; the area is estimated from a nomogram (height and weight) based on cadaver studies, and newer devices measure the diameter by M-mode ultrasound. 70% of SV passes through the descending aorta and the rest goes to the upper body; CO is calculated with this assumption. The waveform also yields <b>stroke distance</b> (SD; the area under the velocity–time curve, the VTI: the number of centimetres the column of blood travels in the aorta with each beat), <b>peak velocity</b> (PV; the highest velocity in systole, an indicator of left ventricular contractility; normally 90–120 cm/s at age 20 and 50–80 cm/s at age 70) and <b>corrected flow time</b> (FTc; the flow time corrected for HR, reflecting preload; normally 330–360 ms). A low FTc suggests hypovolaemia or increased afterload, and a high FTc suggests vasodilatation. [[K1 s. 128–129]]</p>
  </div>
  <div class="cols" style="margin-top:14px">
    <div class="card"><span class="tag ok">Oesophageal Doppler: advantages</span><ul style="margin-top:8px"><li>No arterial or central catheter is needed (the patient whose CO is to be monitored often already has one).</li><li>Oesophageal tone holds the probe in place; it needs repositioning from time to time.</li><li>No calibration is needed.</li><li>Measurements are continuous. [[K1 s. 129]]</li></ul></div>
    <div class="card"><span class="tag crit">Oesophageal Doppler: disadvantages</span><ul style="margin-top:8px"><li>Poorly tolerated by the awake patient.</li><li>Probe movement and surgical diathermy distort the trace.</li><li>Estimates of the aortic cross-sectional area and of the fraction of SV passing through the descending aorta may be wrong.</li><li>Contraindicated in pharyngo-oesophageal pathology (e.g. oesophageal varices). [[K1 s. 129]]</li></ul></div>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p><b>Transoesophageal echocardiography (TOE)</b> is now standard practice in cardiac anaesthesia and cardiac intensive care: the large, multiplane transducer in the oesophagus of the anaesthetised patient gives detailed two-dimensional images of the heart and great vessels. CO is calculated in two ways: the EDV and ESV of the conical left ventricle are estimated with reasonable accuracy from longitudinal and transverse diameters in systole and diastole, with EDV − ESV = SV and SV × HR = CO; or the flow in the left ventricular outflow tract is obtained from the Doppler principle and the measured cross-sectional area. TOE also shows valve dysfunction and regional wall motion abnormalities; but the size and cost of the device and the extensive training required limit its widespread use. [[K1 s. 129]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d29-p1">
  <h2>In Part I</h2>
  <p class="intro">MTF questions on this chapter test numerical values: CO = SV × HR and 5.25 L/min, CI 3.0–3.5 and SVI 33–47, denervated heart 100–120/min, a diastole of ~0.15 s above 150/min, pregnancy 50% and meals 25%. The mechanisms of the Bowditch and Anrep effects, MAP ≈ CO × SVR and viscosity, and fixed output in aortic stenosis are also frequent topics. In the measurement section, questions cover the Fick example, Stewart–Hamilton, the advantages of thermodilution and the complications of the PAC, the difference in calibration between PiCCO and LiDCO, the SVV thresholds and oesophageal Doppler measurements. The questions below were written for this atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz29-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz29-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz29-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d29-p2">
  <h2>In Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Opening question · example</span><p style="margin-top:10px;font-size:18px"><b>"What is cardiac output and what does it depend on? By what methods can you measure cardiac output in the operating theatre and in intensive care? Explain the principle and limitations of thermodilution."</b></p><p class="small muted" style="margin-top:6px">A question written for this atlas, similar to an SOE 1 opening. Preparation time is 10 minutes.</p></div>
  <h3 style="margin:18px 0 10px">Answer outline</h3>
  <ol class="iskelet">
    <li><b>Start with the definition.</b> CO is the volume of blood a ventricle ejects per minute: CO = SV × HR = 70 mL × 75/min = 5.25 L/min; it can increase fivefold in exercise. Indexed to size, CI is 3.0–3.5 L min⁻¹ m⁻² and SVI is 33–47 mL m⁻² beat⁻¹. [[K1 s. 121, 123]]</li>
    <li><b>Heart rate.</b> It is the main regulator (HR ×3, SV +50%). SA node; denervated heart 100–120/min; tonic vagal activity (M2) lowers it to 60–70/min; in exercise, vagal withdrawal and β1 stimulation. Output increases up to 140/min; above 150/min, diastole is ~0.15 s and output falls. [[K1 s. 122]]</li>
    <li><b>Stroke volume.</b> Preload (Starling; surrogates LVEDV, LVEDP, CVP, PCWP; venous return), contractility (sympathetic β1, Bowditch, drugs, disease; dP/dt), afterload (SVR, MAP; with a sudden rise SV falls transiently, and the Anrep effect reduces the fall). [[K1 s. 121–123]]</li>
    <li><b>Relationship to pressure.</b> MAP ≈ CO × SVR (if right atrial pressure is small); SVR depends on arteriolar radius and viscosity. Example: fixed output in severe aortic stenosis, exertional syncope, and severe hypotension in neuraxial block. [[K1 s. 123–124]]</li>
    <li><b>Classify.</b> Invasive (Fick-based: direct Fick, dye/lithium dilution, thermodilution; pulse contour), minimally invasive (oesophageal Doppler, TOE), non-invasive (transthoracic Doppler, bioimpedance, MR). [[K1 s. 124]]</li>
    <li><b>Thermodilution.</b> Fick principle → Stewart–Hamilton. The PAC is advanced from the right heart into the pulmonary artery; 10–15 mL of cold saline into the right atrium; the thermistor records the temperature–time curve; CO is inversely proportional to the area. Advantages: no blood sample, no recirculation, usable with an IABP and in arrhythmia, averaging of 3–4 measurements. Limitations: PAC complications (arrhythmia, infection, valve damage, pulmonary artery rupture), no benefit shown in PAC-Man. [[K1 s. 125–127]]</li>
    <li><b>Finish with the alternatives.</b> PiCCO and LiDCO (calibrated), FloTrac/Vigileo and LiDCOrapid (not calibrated), SVV ≥ 15% predicts fluid response; misleading conditions. Oesophageal Doppler: 45°, the 70% rule, SD, PV, FTc 330–360 ms. TOE: CO from volumes or from LVOT Doppler. [[K1 s. 127–129]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Draw.</b> The guide recommends starting the answer with a diagram [[S6 s. 11]]. Here the most productive drawing is the thermodilution curve: the horizontal axis 0–20 s, the vertical axis temperature change; a curve that falls quickly and returns slowly, with a shaded area. Beside it, draw a second, shallower and shorter curve at a higher output and write "CO = injectate heat deficit / area"; add the recirculation peak of the dye curve as a dashed line. [[K1 s. 125–126]]</div>
    <div class="note plain"><b>Possible follow-up questions.</b> Define the Fick principle and calculate CO with typical values. Where is mixed venous blood taken from, and why is a central venous sample misleading? How do you overcome the recirculation problem in dye dilution? How does calibration differ between PiCCO and LiDCO? What is SVV, and at what value would you give fluid? What does a low FTc tell you in oesophageal Doppler? What are the Bowditch and Anrep effects? Why is spinal anaesthesia dangerous in a patient with aortic stenosis? All the answers are in the sections above. [[K1 s. 123–129]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d29-ozet">
  <h2>Summary</h2>
  <ul class="ozet">
    <li>CO = SV × HR; the typical resting value is 70 mL × 75/min = 5.25 L/min. CI = CO/BSA (3.0–3.5 L min⁻¹ m⁻²), SVI = SV/BSA (33–47 mL m⁻² beat⁻¹). [[K1 s. 121, 123]]</li>
    <li>SV is determined by preload (surrogates LVEDV, LVEDP, CVP, PCWP), contractility (index dP/dt) and afterload (surrogates MAP, SVR; PVR on the right). [[K1 s. 121]]</li>
    <li>Normally HR changes CO most; denervated heart 100–120/min, tonic vagal activity 60–70/min. Output increases up to ~140/min; above 150/min diastole falls to ~0.15 s and output falls. [[K1 s. 122]]</li>
    <li>Contractility is altered by sympathetic β1 stimulation, tachycardia (Bowditch: accumulation of intracellular Na⁺ and Ca²⁺), drugs and diseases; with a sudden rise in afterload, SV falls transiently, the Starling mechanism restores it, and the Anrep effect reduces the fall. [[K1 s. 122–123]]</li>
    <li>MAP ≈ CO × SVR; in severe aortic stenosis (&lt; 1.0 cm²) CO is fixed: syncope in exercise, severe hypotension in neuraxial block. [[K1 s. 123–124]]</li>
    <li>Fick principle: CO = V̇O₂ / (CaO₂ − CvO₂) = 250 / 0.05 = 5000 mL/min. In dilution methods, CO = amount of indicator / area under the curve; the recirculation problem with dye is reduced by log transformation. [[K1 s. 124–125]]</li>
    <li>Thermodilution (PAC, 10–15 mL cold saline) is the gold standard, but the PAC has serious complications and PAC-Man showed no benefit. [[K1 s. 126–127]]</li>
    <li>Pulse contour: PiCCO and LiDCO are calibrated, FloTrac and LiDCOrapid are not; SVV ≥ 15% makes a fluid response likely. Oesophageal Doppler measures 70% of SV in the descending aorta (FTc 330–360 ms); TOE gives CO from volumes or from LVOT Doppler. [[K1 s. 127–129]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="29"></div>
  <nav class="ders-gec" aria-label="Between chapters">
    <a href="#/dersler/fizyoloji/28">← Chapter 28 · The cardiac cycle</a>
    <a href="#/dersler/fizyoloji/30">Next: Chapter 30 · Starling's law and cardiac dysfunction →</a>
  </nav>
</section>
`,
};
